"use server";
import { prisma } from "@/src/lib/prisma";
import { requireAdmin } from "@/src/lib/admin-auth";
import { OrderIdSchema } from "@/src/schema";
import { revalidatePath } from "next/cache";

export async function completeOrder(formData: FormData) {
  await requireAdmin();

  const data = {
    orderId: formData.get("order_id"),
  };

  const result = OrderIdSchema.safeParse(data);

  if (!result.success) {
    throw new Error("El identificador de la orden no es válido.");
  }

  const updatedOrder = await prisma.order.updateMany({
    where: {
      id: result.data.orderId,
      status: false,
    },
    data: {
      status: true,
      orderReadyAt: new Date(),
    },
  });

  if (updatedOrder.count === 0) {
    throw new Error("La orden no existe o ya está lista.");
  }

  revalidatePath("/admin/orders");
}
