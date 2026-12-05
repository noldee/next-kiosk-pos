import Link from "next/link";

type ProductsPaginationProps = {
  page: number;
  totalPages: number;
  query?: string;
};

function getPageHref(page: number, query: string) {
  const searchParams = new URLSearchParams();
  searchParams.set("page", String(page));
  if (query) {
    searchParams.set("q", query);
  }
  return `/admin/products?${searchParams.toString()}`;
}

export default function ProductsPagination({
  page,
  totalPages,
  query = "",
}: ProductsPaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  return (
    <nav
      aria-label="Paginación de productos"
      className="flex flex-wrap items-center justify-center gap-2 py-10"
    >
      {page > 1 && (
        <Link
          href={getPageHref(page - 1, query)}
          className="rounded border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 hover:bg-gray-50"
        >
          Anterior
        </Link>
      )}
      {Array.from({ length: totalPages }, (_, index) => index + 1).map(
        (pageNumber) => (
          <Link
            key={pageNumber}
            href={getPageHref(pageNumber, query)}
            aria-label={`Página ${pageNumber}`}
            aria-current={pageNumber === page ? "page" : undefined}
            className={`rounded border px-3 py-2 text-sm ${
              pageNumber === page
                ? "border-indigo-600 bg-indigo-600 font-bold text-white"
                : "border-gray-300 bg-white text-gray-900 hover:bg-gray-50"
            }`}
          >
            {pageNumber}
          </Link>
        ),
      )}
      {page < totalPages && (
        <Link
          href={getPageHref(page + 1, query)}
          className="rounded border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 hover:bg-gray-50"
        >
          Siguiente
        </Link>
      )}
    </nav>
  );
}
