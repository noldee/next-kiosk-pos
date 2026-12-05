import OrderCard from "@/components/order/OrderCard";
import Heading from "@/components/ui/Heading";
import { prisma } from "@/src/lib/prisma";
import Link from "next/link";

async function getOrders(isReady: boolean) {
  return prisma.order.findMany({
    where: {
      status: isReady,
    },
    orderBy: isReady ? { orderReadyAt: "desc" } : { date: "asc" },
    include: {
      orderProducts: {
        include: {
          product: { select: { id: true, name: true } },
        },
      },
    },
  });
}

export default async function OrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string | string[] }>;
}) {
  const { status } = await searchParams;
  const isReady = status === "ready";
  const orders = await getOrders(isReady);

  return (
    <>
      <Heading>{isReady ? "Órdenes listas" : "Órdenes nuevas"}</Heading>

      <nav
        aria-label="Filtrar órdenes"
        className="mt-6 flex gap-3 border-b border-gray-200"
      >
        <Link
          href="/admin/orders"
          aria-current={!isReady ? "page" : undefined}
          className={`border-b-2 px-4 py-3 font-semibold ${
            !isReady
              ? "border-indigo-600 text-indigo-700"
              : "border-transparent text-gray-600 hover:text-gray-900"
          }`}
        >
          Nuevas
        </Link>
        <Link
          href="/admin/orders?status=ready"
          aria-current={isReady ? "page" : undefined}
          className={`border-b-2 px-4 py-3 font-semibold ${
            isReady
              ? "border-indigo-600 text-indigo-700"
              : "border-transparent text-gray-600 hover:text-gray-900"
          }`}
        >
          Listas
        </Link>
      </nav>

      {orders.length ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-5 mt-5">
          {orders.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      ) : (
        <p className="mt-8 text-center text-gray-600">
          {isReady ? "No hay órdenes listas." : "No hay órdenes nuevas."}
        </p>
      )}
    </>
  );
}