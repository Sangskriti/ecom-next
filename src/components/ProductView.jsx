"use client";

import { useState } from "react";
import Image from "next/image";
import { Star, Heart, ShoppingCart, ChevronUp, ChevronDown, ArrowRight, X } from "lucide-react";
import { useCart } from "@/app/context/CartContext";
import Link from "next/link";

export default function ProductView({ product, relatedProducts = [] }) {
  const images = product.images || [product.image, product.image];
  const [selectedImage, setSelectedImage] = useState(product.image);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("reviews");
  
  // Cart Context & Local State for View Switching
  const { cart, addToCart, removeFromCart, updateQuantity } = useCart();
  const [showCartView, setShowCartView] = useState(false);

  // ================= REVIEWS STATE =================
  const [reviews, setReviews] = useState([
    {
      id: 1,
      name: "MD MERAJ",
      avatarBg: "bg-teal-500",
      date: "2025-08-18",
      rating: 5,
      comment:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500.",
    },
    {
      id: 2,
      name: "Natinael Ch",
      avatarBg: "bg-red-500",
      date: "2025-08-18",
      rating: 5,
      comment:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500.",
    },
  ]);

  const [newComment, setNewComment] = useState("");
  const [newRating, setNewRating] = useState(5);

  const handleQuantity = (type) => {
    if (type === "inc") setQuantity((prev) => prev + 1);
    if (type === "dec" && quantity > 1) setQuantity((prev) => prev - 1);
  };

  // Add to cart click handler
  const handleAddToCartClick = () => {
    addToCart(product, quantity);
    setShowCartView(true);
  };

  // Dynamic calculations for Cart
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const totalItemsCount = cart.reduce((acc, item) => acc + item.qty, 0);

  // Handle Review Submission
  const handleReviewSubmit = (e) => {
    e.preventDefault();

    if (!newComment.trim()) {
      alert("Please write a review before submitting!");
      return;
    }

    const colors = ["bg-blue-500", "bg-purple-500", "bg-pink-500", "bg-amber-500", "bg-indigo-500"];
    const randomBg = colors[Math.floor(Math.random() * colors.length)];
    const today = new Date().toISOString().split("T")[0];

    const reviewObject = {
      id: Date.now(),
      name: "User",
      avatarBg: randomBg,
      date: today,
      rating: newRating,
      comment: newComment,
    };

    setReviews([reviewObject, ...reviews]);
    setNewComment("");
    setNewRating(5);
  };

  // ==================== CART PAGE VIEW (WHEN ADD TO CART IS CLICKED) ====================
  if (showCartView) {
    return (
      <div className="bg-gray-50 min-h-screen py-10 font-sans">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* LEFT COLUMN: CART ITEMS */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="border-b border-gray-100 pb-4 mb-6 flex justify-between items-center">
              <div>
                <h1 className="text-xl font-bold text-gray-800">Your Cart</h1>
                <p className="text-sm text-gray-400 mt-1">
                  There are {totalItemsCount} products in your cart
                </p>
              </div>
              <button
                onClick={() => setShowCartView(false)}
                className="text-xs text-[#00C292] font-semibold underline hover:text-emerald-600"
              >
                ← Continue Shopping
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="py-12 text-center text-gray-500 font-medium">
                Your cart is empty!
              </div>
            ) : (
              <div className="divide-y divide-gray-100">
                {cart.map((item) => {
                  const discountPercent = item.oldPrice
                    ? Math.round(((item.oldPrice - item.price) / item.oldPrice) * 100)
                    : null;

                  return (
                    <div
                      key={item.id}
                      className="py-5 flex items-center justify-between gap-4 first:pt-0 last:pb-0"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 flex-shrink-0 border border-gray-100 rounded-lg p-1 flex items-center justify-center bg-white">
                          <Image
                            src={item.image}
                            alt={item.name}
                            width={60}
                            height={60}
                            className="object-contain max-h-full"
                          />
                        </div>

                        <div>
                          <span className="text-xs text-gray-400 font-medium">
                            {item.category || item.brand || "Brand"}
                          </span>
                          <h3 className="text-sm font-semibold text-gray-800 leading-snug line-clamp-1">
                            {item.name}
                          </h3>

                          <div className="flex items-center gap-0.5 my-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                size={12}
                                className={`${
                                  i < (item.rating || 5)
                                    ? "fill-yellow-400 text-yellow-400"
                                    : "text-gray-300"
                                }`}
                              />
                            ))}
                          </div>

                          <div className="flex items-center gap-3 text-sm mt-1">
                            <select
                              value={item.qty}
                              onChange={(e) => updateQuantity(item.id, e.target.value)}
                              className="border border-gray-200 rounded px-2 py-0.5 text-xs text-gray-600 bg-gray-50 focus:outline-none"
                            >
                              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((q) => (
                                <option key={q} value={q}>
                                  Qty:{q}
                                </option>
                              ))}
                            </select>

                            <span className="font-bold text-red-500">
                              ${item.price.toFixed(2)}
                            </span>

                            {item.oldPrice && (
                              <del className="text-xs text-gray-400">
                                ${item.oldPrice.toFixed(2)}
                              </del>
                            )}

                            {discountPercent && (
                              <span className="text-xs font-semibold text-[#00C292]">
                                {discountPercent}% OFF
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-gray-400 hover:text-gray-600 p-1"
                      >
                        <X size={18} />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: CART TOTALS */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-lg font-bold text-gray-800 mb-6">Cart Totals</h2>

            <div className="space-y-4 text-sm border-b border-gray-100 pb-6">
              <div className="flex justify-between items-center">
                <span className="text-gray-500">Subtotal</span>
                <span className="font-bold text-red-500">
                  ${subtotal.toFixed(2)}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-gray-500">Shipping</span>
                <span className="font-semibold text-gray-800">Free</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-gray-500">Estimate for</span>
                <span className="font-semibold text-gray-800">India</span>
              </div>

              <div className="flex justify-between items-center pt-2">
                <span className="text-gray-500 font-medium">Total</span>
                <span className="font-bold text-red-500 text-base">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
            </div>

            <Link
              href="/checkout"
              className="block text-center w-full mt-6 bg-[#00C292] hover:bg-[#00a87e] text-white font-semibold py-3 rounded-lg transition-colors shadow-sm"
            >
              Next
            </Link>
          </div>

        </div>
      </div>
    );
  }

  // ==================== MAIN PRODUCT VIEW ====================
  return (
    <div className="max-w-6xl mx-auto px-5 py-10 font-sans">
      {/* TOP SECTION: PRODUCT DETAILS */}
      <div className="grid md:grid-cols-2 gap-10">
        {/* Left Column: Images */}
        <div>
          <div className="relative border-2 border-blue-400 rounded-lg p-6 flex justify-center items-center bg-white min-h-[380px]">
            {product.discountPercent && (
              <span className="absolute top-3 left-3 bg-[#00C292] text-white text-xs font-semibold px-2 py-1 rounded">
                {product.discountPercent}%
              </span>
            )}

            <Image
              src={selectedImage}
              alt={product.name}
              width={350}
              height={350}
              className="object-contain max-h-[320px]"
              priority
            />
          </div>

          <div className="flex gap-3 mt-4">
            {images.map((img, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(img)}
                className={`border-2 rounded-md p-1 w-16 h-16 flex items-center justify-center transition-all ${
                  selectedImage === img ? "border-green-500" : "border-gray-200"
                }`}
              >
                <Image
                  src={img}
                  alt={`${product.name} thumbnail ${index + 1}`}
                  width={50}
                  height={50}
                  className="object-contain max-h-full"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Right Column: Info */}
        <div className="flex flex-col justify-start">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 leading-tight">
            {product.name}
          </h1>

          <div className="flex items-center gap-3 mt-3 text-sm text-gray-600">
            <span>
              Brand: <strong className="text-gray-800">{product.brand || "Lay's"}</strong>
            </span>

            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  className={`${
                    i < (product.rating || 5)
                      ? "fill-yellow-400 text-yellow-400"
                      : "text-gray-300"
                  }`}
                />
              ))}
            </div>

            <span className="text-gray-500">Review ({reviews.length})</span>
          </div>

          <div className="mt-5 flex items-baseline gap-4">
            <span className="text-2xl font-extrabold text-red-500">
              ${product.price}
            </span>

            {product.oldPrice && (
              <del className="text-gray-400 font-medium">${product.oldPrice}</del>
            )}

            <span className="text-sm font-semibold text-gray-600 ml-2">
              Available In Stock:{" "}
              <span className="text-green-600 font-bold">
                {product.stock ? `${product.stock.toLocaleString()} Items` : "74,853 Items"}
              </span>
            </span>
          </div>

          <div className="mt-6 text-gray-500 text-sm leading-relaxed space-y-3">
            <p>
              {product.description ||
                "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s."}
            </p>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <div className="flex items-center border border-gray-300 rounded-md px-3 py-1.5 bg-white">
              <span className="text-gray-700 font-semibold w-6 text-center select-none">
                {quantity}
              </span>
              <div className="flex flex-col ml-3 pl-2 border-l border-gray-200">
                <button
                  onClick={() => handleQuantity("inc")}
                  className="text-gray-500 hover:text-black"
                >
                  <ChevronUp size={12} />
                </button>
                <button
                  onClick={() => handleQuantity("dec")}
                  className="text-gray-500 hover:text-black"
                >
                  <ChevronDown size={12} />
                </button>
              </div>
            </div>

            {/* ADD TO CART BUTTON */}
            <button
              onClick={handleAddToCartClick}
              className="flex items-center gap-2 bg-[#00C292] hover:bg-[#00a87e] text-white font-medium px-6 py-2.5 rounded-md transition-colors shadow-sm"
            >
              <ShoppingCart size={18} />
              <span>Add to Cart</span>
            </button>

            <button className="p-2.5 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors">
              <Heart size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* TAB SECTION */}
      <div className="mt-16 border-t border-gray-200 pt-8">
        <div className="flex gap-8 text-lg font-semibold border-b border-gray-200 pb-3">
          <button
            onClick={() => setActiveTab("description")}
            className={`pb-3 relative transition-colors ${
              activeTab === "description"
                ? "text-gray-900 border-b-2 border-green-500"
                : "text-gray-400 hover:text-gray-600"
            }`}
          >
            Description
          </button>
          <button
            onClick={() => setActiveTab("reviews")}
            className={`pb-3 relative transition-colors ${
              activeTab === "reviews"
                ? "text-[#00C292] border-b-2 border-[#00C292]"
                : "text-gray-400 hover:text-gray-600"
            }`}
          >
            Reviews ({reviews.length})
          </button>
        </div>

        {activeTab === "description" && (
          <div className="py-6 text-gray-600 text-sm leading-relaxed">
            <p>
              {product.description ||
                "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s."}
            </p>
          </div>
        )}

        {activeTab === "reviews" && (
          <div className="py-6">
            <h3 className="text-md font-semibold text-gray-800 mb-6">
              Customer questions & answers
            </h3>

            <div className="space-y-6">
              {reviews.map((rev) => (
                <div key={rev.id} className="flex gap-4 items-start">
                  <div
                    className={`w-10 h-10 rounded-full text-white flex items-center justify-center font-bold text-sm ${rev.avatarBg}`}
                  >
                    {rev.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .toUpperCase()}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold text-gray-800 text-sm">
                          {rev.name}
                        </h4>
                        <span className="text-xs text-gray-400">{rev.date}</span>
                      </div>
                      <div className="flex items-center gap-0.5">
                        {[...Array(rev.rating)].map((_, i) => (
                          <Star
                            key={i}
                            size={14}
                            className="fill-yellow-400 text-yellow-400"
                          />
                        ))}
                      </div>
                    </div>
                    <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                      {rev.comment}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={handleReviewSubmit} className="mt-10 max-w-xl">
              <h3 className="text-md font-semibold text-gray-800 mb-3">
                Add a review
              </h3>
              
              <textarea
                rows={6}
                cols={20}
                placeholder="Write a review..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-green-500 resize-none"
              ></textarea>

              <div className="flex items-center gap-1 my-3">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setNewRating(star)}
                  >
                    <Star
                      size={18}
                      className={`${
                        star <= newRating
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-300"
                      }`}
                    />
                  </button>
                ))}
              </div>

              <button
                type="submit"
                className="bg-[#00C292] hover:bg-[#00a87e] text-white text-sm font-semibold px-5 py-2.5 rounded-md transition-colors"
              >
                Submit Review
              </button>
            </form>
          </div>
        )}
      </div>

      {/* RELATED PRODUCTS */}
      <div className="mt-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-800">Related Products</h2>
          <a
            href="#"
            className="text-xs text-gray-500 hover:text-black flex items-center gap-1"
          >
            View All <ArrowRight size={12} />
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {(relatedProducts.length > 0 ? relatedProducts : [1, 2, 3, 4, 5, 6]).map((item, idx) => (
            <div
              key={idx}
              className="border border-gray-200 rounded-lg p-3 flex flex-col items-center hover:shadow-md transition-shadow bg-white"
            >
              <div className="w-full h-32 relative flex items-center justify-center">
                <Image
                  src={typeof item === "object" ? item.image : product.image}
                  alt="Related Product"
                  width={100}
                  height={100}
                  className="object-contain max-h-full"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}