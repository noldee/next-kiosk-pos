import { Product } from "@/src/generated/prisma/client";
import { formatCurrency } from "@/src/utils";
import Image from "next/image";
import { AddProductButton } from "./AddProductButton";

type ProductCardProps = {
  products: Pick<
    Product,
    "id" | "name" | "price" | "image" | "imageMimeType"
  >;
};
export default function ProductCard({ products }: ProductCardProps) {
  const imageSrc = products.imageMimeType
    ? `/api/products/${products.id}/image`
    : `/products/${products.image}.jpg`;

  return (
    <div className="borde bg-white">
      <Image
        src={imageSrc}
        alt={`Imagen platillo ${products.name}`}
        width={480}
        height={500}
        className="w-full aspect-square object-cover"
      />

      <div className="p-5">
        <h3 className="text-2xl font-bold">{products.name}</h3>
        <p className="mt-5 font-black text-4xl text-amber-500">
          {formatCurrency(products.price)}
        </p>

          <AddProductButton product={products}/>
      </div>
    </div>
  );
}
