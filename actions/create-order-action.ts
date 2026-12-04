"use server";

import { prisma } from "@/src/lib/prisma";
import { OrderSchema } from "@/src/schema";

export async function createOrder(data: unknown) {
  const result = OrderSchema.safeParse(data);

  if (!result.success) {
    return {
      success: false,
      errors: result.error.issues,
    };
  }

  try {
    const order = await prisma.order.create({
      data: {
        name: result.data.name,
        total: result.data.total,
        orderProducts: {
          create: result.data.order.map((product) => ({
            productId: product.id,
            quantity: product.quantity,
          })),
        },
      },
    });

    console.log("Orden creada:", order);

    return {
      success: true,
      orderId: order.id,
    };
  } catch (error) {
    console.error("Error al crear la orden:", error);

    return {
      success: false,
      errors: [
        {
          message: "No se pudo registrar el pedido",
        },
      ],
    };
  }
}