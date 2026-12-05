import z from "zod";

export const OrderSchema = z.object({
  name: z.string().min(1, "Tu nombre es obligatorio"),
  total: z.number().min(1, "Hay errores en la orden"),
  order: z.array(
    z.object({
      id: z.number(),
      name: z.string(),
      quantity: z.number(),
      subtotal: z.number(),
    }),
  ),
});

export const OrderIdSchema = z.object({
  orderId: z
    .string()
    .regex(/^[1-9]\d*$/, "El identificador de la orden no es válido")
    .transform(Number),
});

export const ProductFieldsSchema = z.object({
  name: z.string().trim().min(1, "El nombre es obligatorio").max(100, "El nombre no puede superar 100 caracteres"),
  price: z.coerce.number().finite().positive("El precio debe ser mayor que cero"),
  categoryId: z.coerce.number().int().positive("Selecciona una categoría"),
});

export const ProductSearchSchema = z
  .string()
  .trim()
  .max(80, "La búsqueda no puede superar 80 caracteres");

export const AdminLoginSchema = z.object({
  username: z.string().trim().min(1, "El usuario es obligatorio").max(100),
  password: z.string().min(1, "La contraseña es obligatoria").max(1024),
});
