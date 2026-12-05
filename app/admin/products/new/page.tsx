import ProductForm from "@/components/admin/ProductForm";
import Heading from "@/components/ui/Heading";
import { prisma } from "@/src/lib/prisma";
import { connection } from "next/server";

export default async function NewProductPage() {
  await connection();
  const categories = await prisma.category.findMany({
    select: { id: true, name: true },
    orderBy: { name: "asc" },
  });

  return (
    <>
      <Heading>Crear producto</Heading>
      <ProductForm categories={categories} />
    </>
  );
}
