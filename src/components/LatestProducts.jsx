"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const DATA = {
  items: [
    {
      image: "/images/latestproducts/image1.png",
      name: "100 Percent Apple Juice – 64 fl oz Bottle",
      rating: 4,
      price: "5.48",
      old: "6.98",
    },
    {
      image: "/images/latestproducts/image2.png",
      name: "Fresh Baked Butter Croissants, 6 ct",
      rating: 5,
      price: "4.28",
      old: "5.10",
    },
    {
      image: "/images/latestproducts/image3.png",
      name: "Everything Bagels, 6 ct Pack",
      rating: 4,
      price: "3.98",
      old: "4.76",
    },
    {
      image: "/images/latestproducts/image4.png",
      name: "Great Value Rising Crust Supreme Pizza",
      rating: 4,
      price: "6.48",
      old: "7.98",
    },
    {
      image: "/images/latestproducts/image5.png",
      name: "French Baguette, Bakery Fresh",
      rating: 4,
      price: "2.48",
      old: "3.10",
    },
    {
      image: "/images/latestproducts/image6.png",
      name: "Chocolate Chip Muffins, 4 ct",
      rating: 4,
      price: "3.68",
      old: "4.50",
    },
  ],
};


function Stars({ rating }) {
  const full = "★★★★★".slice(0, rating);
  const empty = "★★★★★".slice(rating);
  return (
    <div className="text-[12px] text-amber-400 tracking-wider mb-1.5">
      {full}
      <span className="text-stone-200">{empty}</span>
    </div>
  );
}

function ProductCard({ product, bg, index }) {
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 1200);
    return () => clearTimeout(t);
  }, [added]);

  return (
    <div
      className="flex flex-col bg-white border border-stone-200 rounded-[10px] p-4 pb-[18px] opacity-0 translate-y-2 animate-[riseIn_.38s_ease_forwards] hover:shadow-[0_6px_18px_rgba(20,40,30,0.07)] hover:border-stone-300 transition-shadow"
      style={{ animationDelay: `${index * 0.04}s` }}
    >
      <div
        className="w-full aspect-square rounded-lg flex items-center justify-center text-[52px] mb-3 overflow-hidden"
        style={{ background: bg }}
      >
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            width={180}
            height={180}
            className="object-contain w-full h-full"
          />
        ) : (
          <span className="text-[52px]">{product.emoji}</span>
        )}
      </div>
      <div className="text-sm leading-snug font-semibold min-h-[38px] mb-1.5">
        {product.name}
      </div>
      <Stars rating={product.rating} />
      <div className="flex items-baseline gap-2 mb-3">
        <span className="text-red-600 font-bold text-[15px]">
          ${product.price}
        </span>
        <span className="text-stone-400 line-through text-[13px]">
          ${product.old}
        </span>
      </div>
      <button
        onClick={() => setAdded(true)}
        className={`mt-auto font-semibold text-[13.5px] py-2 rounded-md border-[1.5px] transition-colors ${
          added
            ? "bg-emerald-800 border-emerald-800 text-white"
            : "bg-white border-emerald-600 text-emerald-600 hover:bg-emerald-600 hover:text-white"
        }`}
      >
        {added ? "Added ✓" : "Add to Cart"}
      </button>
    </div>
  );
}

export default function LatestProducts() {

  const info = DATA;

  return (
    <div className="bg-[#fbfaf7] text-[#1c2b24] px-10 py-8 pb-[60px] max-[640px]:px-4 max-[640px]:pt-[22px] max-[640px]:pb-10 font-sans">
      <style>{`
        @keyframes riseIn { to { opacity: 1; transform: translateY(0); } }
      `}</style>

      <div className="flex justify-between items-center flex-wrap gap-6 border-b border-stone-200 max-[900px]:flex-col max-[900px]:items-start max-[900px]:gap-4">
        <div className="shrink-0">
          <h1 className="text-[22px] font-semibold m-0 mb-1 tracking-tight">
            Latest Products
          </h1>
        </div>

        <div className="r-1.5 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"></div>
      </div>

      <div
        
        className="grid grid-cols-6 gap-[18px] mt-[26px] max-[1100px]:grid-cols-3 max-[640px]:grid-cols-2"
      >
        {info.items.map((p, idx) => (
          <ProductCard key={p.name} product={p} bg="#f8f8f8" index={idx} />
        ))}
      </div>
    </div>
  );
}
