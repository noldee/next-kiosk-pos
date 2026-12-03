import OrderSidebar from "@/components/order/OrderSidebar";
import OrderSummary from "@/components/order/OrderSummary";
import { Suspense, type ReactNode } from "react";

export default function OrderLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <div className="md:flex">
      <Suspense fallback={<p>Cargando categorías...</p>}>
        <OrderSidebar />
      </Suspense>

      <main className="md:flex-1 md:h-screen md:overflow-y-auto p-5">
        {children}
      </main>

      <OrderSummary />
    </div>
  );
}