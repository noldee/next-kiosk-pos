import { Product } from "@/src/generated/prisma/client";
import { formatCurrency } from "@/src/utils";
import Image from "next/image";
import { AddProductButton } from "./AddProductButton";

type ProductCardProps = {
  products: Product;
};
export default function ProductCard({ products }: ProductCardProps) {
  return (
    <div className="borde bg-white">
      <Image
        src={`/products/${products.image}.jpg`}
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
