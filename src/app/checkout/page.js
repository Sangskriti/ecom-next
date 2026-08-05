"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus, X, CheckCircle, Circle } from "lucide-react";
import { useCart } from "@/app/context/CartContext";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
  const { cart } = useCart();
  const router = useRouter();

  // 🔒 Demo Login State (Later connect this with your Auth Context or LocalStorage)
  const isLoggedIn = false; 

  // Dynamic Addresses State
  const [addresses, setAddresses] = useState([
    {
      id: 1,
      type: "Home",
      name: "RINKU VERMA",
      street: "H No 222 Street No 6 Adarsh Mohalla Delhi",
      city: "India Delhi near govt school",
      phone: "+919873798202",
    },
    {
      id: 2,
      type: "Work",
      name: "RINKU VERMA",
      street: "H No 222 Street No 6 Adarsh Mohalla Delhi",
      city: "India Delhi near govt school",
      phone: "+919873798202",
    },
  ]);

  const [selectedAddressId, setSelectedAddressId] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAddressId, setEditingAddressId] = useState(null);

  // Form State (For both Add and Edit)
  const [formData, setFormData] = useState({
    type: "Home",
    name: "",
    street: "",
    city: "",
    phone: "",
  });

  // Calculate Subtotal
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  // Open Modal for Add
  const handleOpenAddModal = () => {
    setEditingAddressId(null);
    setFormData({ type: "Home", name: "", street: "", city: "", phone: "" });
    setIsModalOpen(true);
  };

  // Open Modal for Edit
  const handleOpenEditModal = (e, addr) => {
    e.stopPropagation(); // Prevents radio selection when clicking EDIT
    setEditingAddressId(addr.id);
    setFormData({
      type: addr.type,
      name: addr.name,
      street: addr.street,
      city: addr.city,
      phone: addr.phone,
    });
    setIsModalOpen(true);
  };

  // Save Address Handler (Handles both ADD and EDIT)
  const handleSaveAddress = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.street || !formData.phone) {
      alert("Please fill in all required fields!");
      return;
    }

    if (editingAddressId) {
      // EDIT Existing Address
      setAddresses((prev) =>
        prev.map((item) =>
          item.id === editingAddressId ? { ...item, ...formData } : item
        )
      );
    } else {
      // ADD New Address
      const newAddress = {
        id: Date.now(),
        ...formData,
      };
      setAddresses([...addresses, newAddress]);
      setSelectedAddressId(newAddress.id);
    }

    setIsModalOpen(false);
  };

  // 🛒 Handle Final Order Place Logic with Auth Check
  const handleCheckout = () => {
    // 1. Cart Empty Check
    if (cart.length === 0) {
      alert("Your cart is empty! Please add items before checkout.");
      return;
    }

    // 2. Address Selection Check
    if (!selectedAddressId) {
      alert("Please select a delivery address.");
      return;
    }

    // 3. Auth Check (Require Registration / Login)
    if (!isLoggedIn) {
      alert("please login to place the order.");
      router.push("/login");
      return;
    }

    // 4. Success Order Placement
    alert("Order Placed Successfully!");
    router.push("/profile");
  };

  return (
    <div className="bg-gray-50 min-h-screen py-10 font-sans">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* ================= LEFT COLUMN: ADDRESS SELECTION ================= */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-xl font-bold text-gray-800">Select Delivery Address</h1>
            <button
              onClick={handleOpenAddModal}
              className="flex items-center gap-1 text-[#00C292] border border-[#00C292] hover:bg-[#00C292] hover:text-white px-3 py-1.5 rounded-md text-xs font-semibold transition-all"
            >
              <Plus size={14} /> Add New Address
            </button>
          </div>

          <div className="space-y-4">
            {addresses.map((addr) => {
              const isSelected = selectedAddressId === addr.id;
              return (
                <div
                  key={addr.id}
                  onClick={() => setSelectedAddressId(addr.id)}
                  className={`relative cursor-pointer border rounded-xl p-5 transition-all ${
                    isSelected
                      ? "border-[#00C292] bg-[#f2fcf8]"
                      : "border-gray-200 bg-white hover:border-gray-300"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5">
                        {isSelected ? (
                          <CheckCircle className="text-[#00C292]" size={20} />
                        ) : (
                          <Circle className="text-gray-400" size={20} />
                        )}
                      </div>

                      <div className="text-sm">
                        <span className="text-gray-500 font-medium text-xs block mb-1">
                          {addr.type}
                        </span>
                        <h3 className="font-bold text-gray-800 uppercase tracking-wide">
                          {addr.name}
                        </h3>
                        <p className="text-gray-600 mt-2 leading-relaxed">
                          {addr.street} <br />
                          {addr.city}
                        </p>
                        <p className="text-gray-600 mt-1 font-medium">{addr.phone}</p>
                      </div>
                    </div>

                    {/* EDIT BUTTON */}
                    <button
                      type="button"
                      onClick={(e) => handleOpenEditModal(e, addr)}
                      className="text-xs text-[#00C292] font-semibold hover:underline"
                    >
                      EDIT
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ================= RIGHT COLUMN: YOUR ORDER SUMMARY ================= */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-bold text-gray-800 pb-4 border-b border-gray-100">
            Your Order
          </h2>

          <div className="flex justify-between text-xs font-semibold text-gray-400 my-3">
            <span>Product</span>
            <span>Subtotal</span>
          </div>

          <div className="divide-y divide-gray-100 max-h-[350px] overflow-y-auto pr-1">
            {cart.length === 0 ? (
              <p className="text-sm text-gray-400 py-4 text-center">No items in cart</p>
            ) : (
              cart.map((item) => (
                <div key={item.id} className="py-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 relative flex-shrink-0 border border-gray-100 rounded p-1">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-contain"
                      />
                    </div>
                    <div>
                      <h4 className="text-xs font-medium text-gray-700 line-clamp-1 max-w-[140px]">
                        {item.name}
                      </h4>
                      <span className="text-xs text-gray-400">Qty : {item.qty}</span>
                    </div>
                  </div>

                  <span className="text-xs font-bold text-gray-800">
                    ${(item.price * item.qty).toFixed(2)}
                  </span>
                </div>
              ))
            )}
          </div>

          <div className="border-t border-gray-100 pt-4 mt-4 space-y-2">
            <div className="flex justify-between text-sm font-semibold text-gray-800">
              <span>Total Amount</span>
              <span className="text-[#00C292] font-bold text-base">
                ${subtotal.toFixed(2)}
              </span>
            </div>
          </div>

          <button
            onClick={handleCheckout}
            className="w-full mt-6 bg-[#00C292] hover:bg-[#00a87e] text-white font-semibold py-3 rounded-lg transition-colors text-center text-sm shadow-sm"
          >
            Checkout
          </button>
        </div>

      </div>

      {/* ================= ADD / EDIT ADDRESS MODAL ================= */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-md w-full p-6 relative shadow-xl">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-black"
            >
              <X size={20} />
            </button>

            <h3 className="text-lg font-bold text-gray-800 mb-4">
              {editingAddressId ? "Edit Address" : "Add New Address"}
            </h3>

            <form onSubmit={handleSaveAddress} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-gray-600 block mb-1">
                  Address Type
                </label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="w-full border border-gray-200 rounded-lg p-2.5 text-sm focus:outline-none focus:border-[#00C292]"
                >
                  <option value="Home">Home</option>
                  <option value="Work">Work</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-600 block mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. RINKU VERMA"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full border border-gray-200 rounded-lg p-2.5 text-sm focus:outline-none focus:border-[#00C292]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-600 block mb-1">
                  Street Address / House No *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. H No 222 Street No 6 Adarsh Mohalla"
                  value={formData.street}
                  onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                  className="w-full border border-gray-200 rounded-lg p-2.5 text-sm focus:outline-none focus:border-[#00C292]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-600 block mb-1">
                  City / Landmark
                </label>
                <input
                  type="text"
                  placeholder="e.g. Delhi near govt school"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full border border-gray-200 rounded-lg p-2.5 text-sm focus:outline-none focus:border-[#00C292]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-600 block mb-1">
                  Phone Number *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. +919873798202"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full border border-gray-200 rounded-lg p-2.5 text-sm focus:outline-none focus:border-[#00C292]"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-sm text-gray-500 hover:text-black font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-sm bg-[#00C292] text-white font-semibold rounded-lg hover:bg-[#00a87e] transition-colors"
                >
                  {editingAddressId ? "Update Address" : "Save Address"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}