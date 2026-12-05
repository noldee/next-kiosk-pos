import { Order, OrderProducts, Product } from "../generated/prisma/client";

export type OrderItem = Pick<Product, "id" | "name" | "price"> & {
  quantity: number;
  subtotal: number;
};

export type OrderWithProducts = Order & {
  orderProducts: (OrderProducts & {
    product: Pick<Product, "id" | "name">;
  })[];
};

export type ProductFormState = {
  error?: string;
  fieldErrors?: Partial<
    Record<"name" | "price" | "categoryId" | "image", string[]>
  >;
};

export type AdminLoginState = {
  error?: string;
};
