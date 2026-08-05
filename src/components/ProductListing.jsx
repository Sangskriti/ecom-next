"use client";

import { useState } from "react";
import ProductCard from "./ProductCard";
import ProductSidebar from "./ProductSidebar";
import { products } from "@/data/products";

export default function ProductListing() {
  const [selectedCategory, setSelectedCategory] =
    useState("");

  const [maxPrice, setMaxPrice] =
    useState(100);

  const [selectedRating, setSelectedRating] =
    useState(0);

  const filteredProducts = products.filter(
    (product) => {
      const categoryMatch =
        !selectedCategory ||
        product.category === selectedCategory;

      const priceMatch =
        product.price <= maxPrice;

      const ratingMatch =
        !selectedRating ||
        product.rating >= selectedRating;

      return (
        categoryMatch &&
        priceMatch &&
        ratingMatch
      );
    }
  );

  return (
    <section className="bg-[#f8f9fa] py-8">
      <div className="max-w-7xl mx-auto px-4 flex gap-6">
        <ProductSidebar
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          maxPrice={maxPrice}
          setMaxPrice={setMaxPrice}
          selectedRating={selectedRating}
          setSelectedRating={setSelectedRating}
        />

        <div className="flex-1">
          <div className="bg-white border rounded-lg p-4 flex justify-between items-center mb-6">
            <p>
              There are {filteredProducts.length} products
            </p>

            <select className="border rounded px-3 py-2">
              <option>Name A-Z</option>
              <option>Name Z-A</option>
              <option>Price Low-High</option>
              <option>Price High-Low</option>
            </select>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}