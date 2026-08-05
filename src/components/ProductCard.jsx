import Image from "next/image";
import { Star } from "lucide-react";
import Link from "next/link";

export default function ProductCard({ product }) {
  return (
    <Link href={`/products/${product.id}`}>
    <div className="bg-white border border-gray-200 rounded-lg p-4 flex flex-col hover:shadow-lg transition-all">
      <div className="flex justify-center">
        <Image
          src={product.image}
          alt={product.name}
          width={180}
          height={180}
          className="h-40 w-auto object-contain"
        />
      </div>

      <h3 className="text-sm font-medium mt-4 min-h-[40px]">
        {product.name}
      </h3>

      <p className="text-xs text-gray-500">
        {product.description || "Juice - 64 fl oz Bottle"}
      </p>

      <div className="flex items-center gap-1 text-yellow-400 mt-2">
        {[...Array(product.rating || 4)].map((_, i) => (
          <Star
            key={i}
            size={14}
            fill="currentColor"
          />
        ))}
      </div>

      <div className="flex items-center gap-2 mt-3">
        <span className="text-red-500 font-bold">
          ${product.price}
        </span>

        {product.oldPrice && (
          <span className="text-gray-400 text-sm line-through">
            ${product.oldPrice}
          </span>
        )}
      </div>

      <button className="mt-auto w-full border border-green-500 text-green-600 py-2 rounded-md hover:bg-green-500 hover:text-white transition-all">
        Add To Cart
      </button>
    </div>
    </Link>
  );
}