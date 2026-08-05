"use client";

import { Star } from "lucide-react";

export default function ProductSidebar({
  selectedCategory,
  setSelectedCategory,
  maxPrice,
  setMaxPrice,
  selectedRating,
  setSelectedRating,
}) {
  const categories = [
    "Fruits & Vegetables",
    "Meats & Seafood",
    "Breakfast & Dairy",
    "Breads & Bakery",
    "Beverages",
  ];

  return (
    <div className="w-[260px] bg-white border rounded-lg p-5 h-fit">
      <h2 className="font-semibold text-lg mb-5">
        Shop by Category
      </h2>

      <div className="space-y-3">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="radio"
            name="category"
            checked={selectedCategory === ""}
            onChange={() => setSelectedCategory("")}
          />
          All Products
        </label>

        {categories.map((category) => (
          <label
            key={category}
            className="flex items-center gap-2 cursor-pointer"
          >
            <input
              type="radio"
              name="category"
              checked={selectedCategory === category}
              onChange={() =>
                setSelectedCategory(category)
              }
            />
            {category}
          </label>
        ))}
      </div>

      <hr className="my-6" />

      <h3 className="font-semibold mb-3">
        Filter By Price
      </h3>

      <input
        type="range"
        min="0"
        max="100"
        value={maxPrice}
        onChange={(e) =>
          setMaxPrice(Number(e.target.value))
        }
        className="w-full"
      />

      <p className="text-sm mt-2">
        Max Price: ${maxPrice}
      </p>

      <hr className="my-6" />

      <h3 className="font-semibold mb-3">
        Filter By Rating
      </h3>

      <div className="space-y-3">
        {[5, 4, 3, 2, 1].map((rating) => (
          <label
            key={rating}
            className="flex items-center gap-2 cursor-pointer"
          >
            <input
              type="radio"
              name="rating"
              checked={selectedRating === rating}
              onChange={() =>
                setSelectedRating(rating)
              }
            />

            <div className="flex text-yellow-400">
              {[...Array(rating)].map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  fill="currentColor"
                />
              ))}
            </div>
          </label>
        ))}
      </div>
    </div>
  );
}