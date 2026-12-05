"use client";

import { saveProduct } from "@/actions/product-actions";
import { ProductFormState } from "@/src/types";
import Image from "next/image";
import Link from "next/link";
import { useActionState } from "react";

type ProductFormProps = {
  categories: { id: number; name: string }[];
  product?: {
    id: number;
    name: string;
    price: number;
    categoryId: number;
    image: string;
    imageMimeType: string | null;
  };
};

const initialState: ProductFormState = {};

export default function ProductForm({ categories, product }: ProductFormProps) {
  const action = saveProduct.bind(null, product?.id ?? null);
  const [state, formAction, isPending] = useActionState(action, initialState);
  const imageSrc = product
    ? product.imageMimeType
      ? `/api/products/${product.id}/image`
      : `/products/${product.image}.jpg`
    : null;

  return (
    <form
      action={formAction}
      className="mx-auto mt-8 max-w-2xl space-y-6 rounded-lg bg-white p-6 shadow"
    >
      <div>
        <label htmlFor="name" className="mb-1 block font-medium text-gray-900">
          Nombre del producto
        </label>
        <input
          id="name"
          name="name"
          type="text"
          defaultValue={product?.name}
          maxLength={100}
          required
          className="w-full rounded border border-gray-300 p-3"
          aria-invalid={Boolean(state.fieldErrors?.name)}
          aria-describedby={state.fieldErrors?.name ? "name-error" : undefined}
        />
        {state.fieldErrors?.name?.[0] && (
          <p id="name-error" role="alert" className="mt-1 text-sm text-red-600">
            {state.fieldErrors.name[0]}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="price" className="mb-1 block font-medium text-gray-900">
          Precio
        </label>
        <input
          id="price"
          name="price"
          type="number"
          min="0.01"
          step="0.01"
          defaultValue={product?.price}
          required
          className="w-full rounded border border-gray-300 p-3"
          aria-invalid={Boolean(state.fieldErrors?.price)}
          aria-describedby={state.fieldErrors?.price ? "price-error" : undefined}
        />
        {state.fieldErrors?.price?.[0] && (
          <p id="price-error" role="alert" className="mt-1 text-sm text-red-600">
            {state.fieldErrors.price[0]}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="categoryId"
          className="mb-1 block font-medium text-gray-900"
        >
          Categoría
        </label>
        <select
          id="categoryId"
          name="categoryId"
          defaultValue={product?.categoryId ?? ""}
          required
          className="w-full rounded border border-gray-300 bg-white p-3"
          aria-invalid={Boolean(state.fieldErrors?.categoryId)}
          aria-describedby={
            state.fieldErrors?.categoryId ? "category-error" : undefined
          }
        >
          <option value="" disabled>
            Selecciona una categoría
          </option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
        {state.fieldErrors?.categoryId?.[0] && (
          <p
            id="category-error"
            role="alert"
            className="mt-1 text-sm text-red-600"
          >
            {state.fieldErrors.categoryId[0]}
          </p>
        )}
      </div>

      {imageSrc && (
        <div>
          <p className="mb-2 font-medium text-gray-900">Imagen actual</p>
          <Image
            src={imageSrc}
            alt={`Imagen actual de ${product?.name}`}
            width={160}
            height={160}
            className="aspect-square rounded object-cover"
          />
        </div>
      )}

      <div>
        <label htmlFor="image" className="mb-1 block font-medium text-gray-900">
          Imagen {product ? "(opcional)" : ""}
        </label>
        <input
          id="image"
          name="image"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          required={!product}
          className="w-full rounded border border-gray-300 p-3"
          aria-invalid={Boolean(state.fieldErrors?.image)}
          aria-describedby={state.fieldErrors?.image ? "image-error" : undefined}
        />
        <p className="mt-1 text-sm text-gray-500">
          Formatos JPG, PNG o WebP. Máximo 2 MB.
        </p>
        {state.fieldErrors?.image?.[0] && (
          <p id="image-error" role="alert" className="mt-1 text-sm text-red-600">
            {state.fieldErrors.image[0]}
          </p>
        )}
      </div>

      {state.error && (
        <p role="alert" className="text-sm text-red-600">
          {state.error}
        </p>
      )}

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={isPending || categories.length === 0}
          className="rounded bg-indigo-600 px-5 py-3 font-bold text-white hover:bg-indigo-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPending
            ? "Guardando..."
            : product
              ? "Guardar cambios"
              : "Crear producto"}
        </button>
        <Link
          href="/admin/products"
          className="rounded border border-gray-300 px-5 py-3 font-bold text-gray-700 hover:bg-gray-50"
        >
          Cancelar
        </Link>
      </div>
      {categories.length === 0 && (
        <p role="alert" className="text-sm text-red-600">
          No hay categorías disponibles para asignar el producto.
        </p>
      )}
    </form>
  );
}
