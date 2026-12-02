import OrderSidebar from "@/components/order/OrderSidebar";
import OrderSummary from "@/components/order/OrderSummary";
import { Suspense, type ReactNode } from "react";

export default function OrderLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <div className="md:flex">
      <Suspense
        fallback={
          <aside className="md:w-72 md:h-screen bg-white p-5">
            Cargando categorías...
          </aside>
        }
      >
        <OrderSidebar />
      </Suspense>

      <main className="md:flex-1 md:h-screen md:overflow-y-auto p-5">
        {children}
      </main>

      <OrderSummary />
    </div>
  );
}