"use server";

import { prisma } from "@/src/lib/prisma";
import { requireAdmin } from "@/src/lib/admin-auth";
import { ProductFieldsSchema } from "@/src/schema";
import { ProductFormState } from "@/src/types";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

const MAX_IMAGE_SIZE = 2 * 1024 * 1024;

function getImageMimeType(bytes: Uint8Array) {
  if (
    bytes.length >= 8 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a
  ) {
    return "image/png";
  }

  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return "image/jpeg";
  }

  if (
    bytes.length >= 12 &&
    String.fromCharCode(...bytes.slice(0, 4)) === "RIFF" &&
    String.fromCharCode(...bytes.slice(8, 12)) === "WEBP"
  ) {
    return "image/webp";
  }

  return null;
}

export async function saveProduct(
  productId: number | null,
  _previousState: ProductFormState,
  formData: FormData,
): Promise<ProductFormState> {
  await requireAdmin();

  const parsedFields = ProductFieldsSchema.safeParse({
    name: formData.get("name"),
    price: formData.get("price"),
    categoryId: formData.get("categoryId"),
  });

  if (!parsedFields.success) {
    return { fieldErrors: parsedFields.error.flatten().fieldErrors };
  }

  if (productId !== null && (!Number.isSafeInteger(productId) || productId <= 0)) {
    return { error: "El producto solicitado no es válido." };
  }

  const category = await prisma.category.findUnique({
    where: { id: parsedFields.data.categoryId },
    select: { id: true },
  });
  if (!category) {
    return {
      fieldErrors: { categoryId: ["La categoría seleccionada no existe."] },
    };
  }

  const imageField = formData.get("image");
  if (imageField !== null && !(imageField instanceof File)) {
    return { fieldErrors: { image: ["Selecciona un archivo de imagen válido."] } };
  }

  const imageFile =
    imageField instanceof File && imageField.size > 0 ? imageField : null;

  if (imageFile && imageFile.size > MAX_IMAGE_SIZE) {
    return { fieldErrors: { image: ["La imagen debe pesar 2 MB o menos."] } };
  }

  let uploadedImage: { bytes: Uint8Array<ArrayBuffer>; mimeType: string } | null =
    null;
  if (imageFile) {
    const bytes = new Uint8Array(imageFile.size);
    bytes.set(new Uint8Array(await imageFile.arrayBuffer()));
    const mimeType = getImageMimeType(bytes);
    if (!mimeType) {
      return {
        fieldErrors: {
          image: ["El archivo debe ser una imagen JPG, PNG o WebP válida."],
        },
      };
    }
    uploadedImage = { bytes, mimeType };
  } else if (productId === null) {
    return {
      fieldErrors: { image: ["Debes seleccionar una imagen para el producto."] },
    };
  }

  if (productId !== null) {
    const existingProduct = await prisma.product.findUnique({
      where: { id: productId },
      select: { id: true },
    });

    if (!existingProduct) {
      return { error: "No se encontró el producto que intentas editar." };
    }

    await prisma.product.update({
      where: { id: productId },
      data: {
        ...parsedFields.data,
        ...(uploadedImage
          ? {
              image: "uploaded",
              imageData: uploadedImage.bytes,
              imageMimeType: uploadedImage.mimeType,
            }
          : {}),
      },
    });
  } else {
    if (!uploadedImage) {
      return {
        fieldErrors: { image: ["Debes seleccionar una imagen para el producto."] },
      };
    }

    await prisma.product.create({
      data: {
        ...parsedFields.data,
        image: "uploaded",
        imageData: uploadedImage.bytes,
        imageMimeType: uploadedImage.mimeType,
      },
    });
  }

  revalidatePath("/admin/products");
  revalidatePath("/order/[category]", "page");
  redirect("/admin/products");
}
