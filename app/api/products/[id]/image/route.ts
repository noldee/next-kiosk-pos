import { prisma } from "@/src/lib/prisma";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const productId = Number(id);

  if (!Number.isSafeInteger(productId) || productId <= 0) {
    return new Response("Imagen no encontrada", { status: 404 });
  }

  const product = await prisma.product.findUnique({
    where: { id: productId },
    select: { imageData: true, imageMimeType: true },
  });

  if (!product?.imageData || !product.imageMimeType) {
    return new Response("Imagen no encontrada", { status: 404 });
  }

  return new Response(new Uint8Array(product.imageData), {
    headers: {
      "Content-Type": product.imageMimeType,
      "Cache-Control": "public, max-age=60",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
