"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const DATA = {
  "Breads & Bakery": {
    color: "#f6ecd9",
    items: [
      {
        image: "/images/popularimage/image1.png",
        name: "100 Percent Apple Juice – 64 fl oz Bottle",
        rating: 4,
        price: "5.48",
        old: "6.98",
      },
      {
        image: "/images/popularimage/image2.png",
        name: "Fresh Baked Butter Croissants, 6 ct",
        rating: 5,
        price: "4.28",
        old: "5.10",
      },
      {
        image: "/images/popularimage/image3.png",
        name: "Everything Bagels, 6 ct Pack",
        rating: 4,
        price: "3.98",
        old: "4.76",
      },
      {
        image: "/images/popularimage/image4.png",
        name: "Great Value Rising Crust Supreme Pizza",
        rating: 4,
        price: "6.48",
        old: "7.98",
      },
      {
        image: "/images/popularimage/image5.png",
        name: "French Baguette, Bakery Fresh",
        rating: 4,
        price: "2.48",
        old: "3.10",
      },
      {
        image: "/images/popularimage/image6.png",
        name: "Chocolate Chip Muffins, 4 ct",
        rating: 4,
        price: "3.68",
        old: "4.50",
      },
    ],
  },
  "Breakfast & Dairy": {
    color: "#eef4ee",
    items: [
      {
        emoji: "🥛",
        name: "Great Value 2% Reduced Fat Milk, 1 Gal",
        rating: 4,
        price: "3.24",
        old: "3.98",
      },
      {
        emoji: "🧈",
        name: "Salted Butter Sticks, 16 oz",
        rating: 5,
        price: "4.12",
        old: "4.98",
      },
      {
        emoji: "🥚",
        name: "Large White Eggs, Grade A, 12 ct",
        rating: 4,
        price: "2.68",
        old: "3.48",
      },
      {
        emoji: "🥣",
        name: "Honey Nut Cereal, Family Size",
        rating: 4,
        price: "4.48",
        old: "5.68",
      },
      {
        emoji: "🧀",
        name: "Sliced Cheddar Cheese, 12 oz",
        rating: 4,
        price: "3.98",
        old: "4.78",
      },
      {
        emoji: "🍯",
        name: "Simply Orange 100% Juice, 64 fl oz",
        rating: 4,
        price: "25.99",
        old: "38.10",
      },
    ],
  },
  "Meats & Seafood": {
    color: "#f7e9e6",
    items: [
      {
        emoji: "🍗",
        name: "Boneless Chicken Breast, Family Pack",
        rating: 4,
        price: "9.98",
        old: "12.48",
      },
      {
        emoji: "🥩",
        name: "Angus Ground Beef 80/20, 1 lb",
        rating: 4,
        price: "5.48",
        old: "6.98",
      },
      {
        emoji: "🐟",
        name: "Atlantic Salmon Fillet, Fresh",
        rating: 5,
        price: "8.98",
        old: "11.20",
      },
      {
        emoji: "🍤",
        name: "Jumbo Shrimp, Peeled & Deveined, 1 lb",
        rating: 4,
        price: "10.48",
        old: "13.60",
      },
      {
        emoji: "🥓",
        name: "Hickory Smoked Bacon, 16 oz",
        rating: 4,
        price: "6.28",
        old: "7.68",
      },
      {
        emoji: "🌭",
        name: "Beef Franks, 8 ct Pack",
        rating: 4,
        price: "3.98",
        old: "4.98",
      },
    ],
  },
  "Fruits & Vegetables": {
    color: "#eaf3e6",
    items: [
      {
        emoji: "🍎",
        name: "Gala Apples, 3 lb Bag",
        rating: 4,
        price: "3.48",
        old: "4.28",
      },
      {
        emoji: "🍌",
        name: "Bananas, Each",
        rating: 4,
        price: "0.24",
        old: "0.32",
      },
      {
        emoji: "🥦",
        name: "Fresh Broccoli Crowns, 1 lb",
        rating: 4,
        price: "1.68",
        old: "2.20",
      },
      {
        emoji: "🍇",
        name: "Red Seedless Grapes, 2 lb Bag",
        rating: 5,
        price: "4.98",
        old: "6.18",
      },
      {
        emoji: "🥕",
        name: "Baby Carrots, 1 lb Bag",
        rating: 4,
        price: "1.28",
        old: "1.68",
      },
      {
        emoji: "🍅",
        name: "Roma Tomatoes, 1 lb",
        rating: 4,
        price: "1.48",
        old: "1.98",
      },
    ],
  },
};

const CATEGORY_NAMES = Object.keys(DATA);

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

export default function PopularProducts() {
  const [active, setActive] = useState(CATEGORY_NAMES[0]);
  const tabsRef = useRef(null);
  const tabRefs = useRef({});
  const switchTimer = useRef(null);
  const [underline, setUnderline] = useState({ left: 0, width: 0 });

  const moveUnderline = () => {
    const tabsEl = tabsRef.current;
    const activeBtn = tabRefs.current[active];
    if (!tabsEl || !activeBtn) return;
    const tabsRect = tabsEl.getBoundingClientRect();
    const r = activeBtn.getBoundingClientRect();
    setUnderline({ left: r.left - tabsRect.left, width: r.width });
  };

  useEffect(() => {
    moveUnderline();
    window.addEventListener("resize", moveUnderline);
    return () => window.removeEventListener("resize", moveUnderline);
  }, [active]);

  const scheduleSwitch = (name) => {
    if (switchTimer.current) clearTimeout(switchTimer.current);
    switchTimer.current = setTimeout(() => setActive(name), 60);
  };

  const info = DATA[active];

  return (
    <div className="bg-[#fbfaf7] text-[#1c2b24] px-10 py-8 pb-[60px] max-[640px]:px-4 max-[640px]:pt-[22px] max-[640px]:pb-10 font-sans">
      <style>{`
        @keyframes riseIn { to { opacity: 1; transform: translateY(0); } }
      `}</style>

      <div className="flex justify-between items-center flex-wrap gap-6 border-b border-stone-200 max-[900px]:flex-col max-[900px]:items-start max-[900px]:gap-4">
        <div className="shrink-0">
          <h1 className="text-[22px] font-semibold m-0 mb-1 tracking-tight">
            Popular Products
          </h1>
          <p className="m-0 text-stone-500 text-[13.5px]">
            Do not miss the current offers
          </p>
        </div>

        <div
          ref={tabsRef}
          className="relative flex items-center gap-1.5 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {CATEGORY_NAMES.map((name) => (
            <button
              key={name}
              ref={(el) => {
                tabRefs.current[name] = el;
              }}
              onMouseEnter={() => scheduleSwitch(name)}
              onFocus={() => scheduleSwitch(name)}
              onClick={() => setActive(name)}
              className={`relative bg-transparent border-none text-[14.5px] px-3.5 pt-2.5 pb-3.5 cursor-pointer whitespace-nowrap transition-colors ${
                active === name
                  ? "text-[#1c2b24] font-semibold"
                  : "text-stone-500 hover:text-[#1c2b24]"
              }`}
            >
              {name}
            </button>
          ))}

          <span
            className="absolute -bottom-px h-[2px] bg-emerald-600 rounded-full transition-[left,width] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]"
            style={{ left: underline.left, width: underline.width }}
          />

          <button
            aria-label="More categories"
            className="bg-transparent border-none cursor-pointer text-stone-500 p-2 ml-1 flex items-center hover:text-[#1c2b24] hover:translate-x-0.5 transition-transform"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M9 6l6 6-6 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>

      <div
        key={active}
        className="grid grid-cols-6 gap-[18px] mt-[26px] max-[1100px]:grid-cols-3 max-[640px]:grid-cols-2"
      >
        {info.items.map((p, idx) => (
          <ProductCard key={p.name} product={p} bg={info.color} index={idx} />
        ))}
      </div>

      <div className="mt-10">
        <Image
          src="/images/banner/image1.png"
          alt="Promotional Banner"
          width={1400}
          height={250}
          className="w-full h-auto rounded-xl"
        />
      </div>
    </div>
  );
}
