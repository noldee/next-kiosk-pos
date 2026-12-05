import ProductTable from "@/components/admin/ProductTable";
import ProductsPagination from "@/components/products/ProductsPagination";
import Heading from "@/components/ui/Heading";
import { prisma } from "@/src/lib/prisma";
import { ProductSearchSchema } from "@/src/schema";
import Link from "next/link";

const PAGE_SIZE = 10;

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{
    page?: string | string[];
    q?: string | string[];
  }>;
}) {
  const { page: pageParam, q: queryParam } = await searchParams;
  const requestedPage =
    typeof pageParam === "string" ? Number(pageParam) : 1;
  const validPage =
    Number.isSafeInteger(requestedPage) && requestedPage > 0
      ? requestedPage
      : 1;
  const searchResult = ProductSearchSchema.safeParse(queryParam ?? "");
  const query = searchResult.success ? searchResult.data : "";
  const where =
    searchResult.success && query
      ? { name: { contains: query, mode: "insensitive" as const } }
      : undefined;

  const totalProducts = searchResult.success
    ? await prisma.product.count({ where })
    : 0;
  const totalPages = Math.ceil(totalProducts / PAGE_SIZE);
  const page = Math.min(validPage, Math.max(totalPages, 1));
  const products =
    totalProducts > 0
      ? await prisma.product.findMany({
          where,
          orderBy: { id: "asc" },
          take: PAGE_SIZE,
          skip: (page - 1) * PAGE_SIZE,
          select: {
            id: true,
            name: true,
            price: true,
            category: { select: { name: true } },
          },
        })
      : [];

  return (
    <>
      <Heading>Administrar Productos</Heading>

      <div className="mt-8 flex flex-wrap items-end justify-between gap-5">
        <form method="get" action="/admin/products" className="flex gap-2">
          <div>
            <label htmlFor="product-search" className="sr-only">
              Buscar productos por nombre
            </label>
            <input
              id="product-search"
              name="q"
              type="search"
              maxLength={80}
              defaultValue={typeof queryParam === "string" ? queryParam : ""}
              placeholder="Buscar productos..."
              className="min-w-60 rounded border border-gray-300 bg-white px-3 py-2"
            />
          </div>
          <button
            type="submit"
            className="rounded bg-indigo-600 px-4 py-2 font-semibold text-white hover:bg-indigo-800"
          >
            Buscar
          </button>
        </form>

        <Link
          href="/admin/products/new"
          className="rounded bg-amber-400 px-4 py-2 font-bold text-gray-900 hover:bg-amber-500"
        >
          Crear producto
        </Link>
      </div>

      {!searchResult.success && (
        <p role="alert" className="mt-3 text-sm text-red-600">
          {searchResult.error.issues[0]?.message ?? "La búsqueda no es válida."}
        </p>
      )}

      <ProductTable products={products} />

      {searchResult.success && products.length === 0 && (
        <p className="mt-8 text-center text-gray-600">
          No se encontraron productos.
        </p>
      )}

      <ProductsPagination
        page={page}
        totalPages={totalPages}
        query={query}
      />
    </>
  );
}
