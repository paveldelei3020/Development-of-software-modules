"use client";

import Image from "next/image";
import { useState } from "react";
import type { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [added, setAdded] = useState(false);

  const formattedPrice = `${product.price.toLocaleString("ru-RU")} ₽`;

  return (
    <article className="w-full rounded-3xl bg-white p-4 shadow-sm flex flex-col justify-between">
      <div>
        <div className="bg-slate-100 rounded-2xl aspect-square flex items-center justify-center p-4 overflow-hidden">
          <Image
            src={product.image}
            alt={product.title}
            width={280}
            height={280}
            className="w-full h-full object-contain"
          />
        </div>

        <h2 className="mt-4 text-xl font-bold leading-snug text-slate-900">
          {product.title}
        </h2>

        <p className="mt-2 text-sm leading-relaxed text-gray-600">
          {product.description}
        </p>
      </div>

      <div className="mt-4 flex flex-col items-start">
        <p className="text-sm font-normal text-gray-800">{formattedPrice}</p>

        <button
          type="button"
          onClick={() => setAdded(true)}
          className="mt-4 rounded-full bg-blue-950 px-6 py-2.5 text-xs font-medium uppercase tracking-wider text-white transition-colors duration-200 hover:bg-blue-800 cursor-pointer"
        >
          {added ? "в корзине" : "в корзину"}
        </button>
      </div>
    </article>
  );
}