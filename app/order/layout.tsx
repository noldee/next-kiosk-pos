import OrderSidebar from "@/components/order/OrderSidebar";
import OrderSummary from "@/components/order/OrderSummary";
import type { ReactNode } from "react";

export default function OrderLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return <>
    <div className="md:flex">
      <OrderSidebar/>

      <main className="md:flex-1 md:h-screen md:overflow-y-scroll p-5">
        {children}
      </main>

      <OrderSummary />
    </div>
  </>;
}
