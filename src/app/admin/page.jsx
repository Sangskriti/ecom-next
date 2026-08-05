"use client";

import { useState, useEffect } from "react";
import { 
  Users, 
  ShoppingBag, 
  Package, 
  FolderTree, 
  Plus, 
  Pencil, 
  Trash2, 
  Search,
  Star,
  X
} from "lucide-react";
import AdminSidebar from "@/components/admin/AdminSidebar";

// ================= DEFAULT DATA =================
const defaultProducts = [
  {
    id: 1,
    name: "Surf Excel Matic Front Load Liquid",
    brand: "Surf Excel",
    category: "Groceries",
    price: 199.00,
    oldPrice: 220.00,
    stock: 7480,
    rating: 4,
    image: "https://via.placeholder.com/50",
  },
  {
    id: 2,
    name: "Saffola Gold Pro Healthy Lifestyle",
    brand: "Saffola",
    category: "Groceries",
    price: 220.00,
    oldPrice: 245.00,
    stock: 14583,
    rating: 5,
    image: "https://via.placeholder.com/50",
  },
];

const defaultOrders = [
  { id: "ORD-101", user: "Rinku Verma", amount: 419.00, date: "2026-08-04", status: "Pending" },
  { id: "ORD-102", user: "Digiender DEV", amount: 220.00, date: "2026-08-03", status: "Processing" },
  { id: "ORD-103", user: "Sufyan Malik", amount: 520.00, date: "2026-08-01", status: "Delivered" },
];

const defaultUsers = [
  { id: 1, name: "Digiender DEV 2", email: "user1@gmail.com", phone: "+91987379****", created: "2025-09-24" },
  { id: 2, name: "Sufyan Malik", email: "user2@gmail.com", phone: "+91987379****", created: "2025-09-24" },
  { id: 3, name: "Galanand", email: "user3@gmail.com", phone: "+91987379****", created: "2025-09-24" },
];

export default function AdminDashboard() {
  // ================= STATES WITH LAZY INITIALIZER =================
  const [products, setProducts] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("admin_products");
      if (saved) return JSON.parse(saved);
      localStorage.setItem("admin_products", JSON.stringify(defaultProducts));
    }
    return defaultProducts;
  });

  const [orders, setOrders] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("admin_orders");
      if (saved) return JSON.parse(saved);
      localStorage.setItem("admin_orders", JSON.stringify(defaultOrders));
    }
    return defaultOrders;
  });

  const [users, setUsers] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("admin_users");
      if (saved) return JSON.parse(saved);
      localStorage.setItem("admin_users", JSON.stringify(defaultUsers));
    }
    return defaultUsers;
  });

  // Modal & Edit States
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState(null);
  const [productForm, setProductForm] = useState({
    name: "", category: "Groceries", price: "", oldPrice: "", stock: ""
  });

  // Search States
  const [productSearch, setProductSearch] = useState("");
  const [userSearch, setUserSearch] = useState("");

  // ================= HANDLERS WITH LOCALSTORAGE =================

  // Save/Update Product
  const handleSaveProduct = (e) => {
    e.preventDefault();
    let updatedProducts = [];

    if (editingProductId) {
      updatedProducts = products.map((p) =>
        p.id === editingProductId
          ? {
              ...p,
              ...productForm,
              price: Number(productForm.price),
              oldPrice: Number(productForm.oldPrice),
              stock: Number(productForm.stock),
            }
          : p
      );
    } else {
      const newProd = {
        id: Date.now(),
        ...productForm,
        brand: "Generic",
        rating: 5,
        price: Number(productForm.price),
        oldPrice: Number(productForm.oldPrice || productForm.price),
        stock: Number(productForm.stock),
        image: "https://via.placeholder.com/50",
      };
      updatedProducts = [...products, newProd];
    }

    setProducts(updatedProducts);
    localStorage.setItem("admin_products", JSON.stringify(updatedProducts));
    setIsProductModalOpen(false);
  };

  // Delete Product
  const handleDeleteProduct = (id) => {
    if (confirm("Are you sure you want to delete this product?")) {
      const updatedProducts = products.filter((p) => p.id !== id);
      setProducts(updatedProducts);
      localStorage.setItem("admin_products", JSON.stringify(updatedProducts));
    }
  };

  // Update Order Status
  const handleStatusChange = (orderId, newStatus) => {
    const updatedOrders = orders.map((ord) =>
      ord.id === orderId ? { ...ord, status: newStatus } : ord
    );
    setOrders(updatedOrders);
    localStorage.setItem("admin_orders", JSON.stringify(updatedOrders));
  };

  // Delete User
  const handleDeleteUser = (id) => {
    if (confirm("Are you sure you want to delete this user?")) {
      const updatedUsers = users.filter((u) => u.id !== id);
      setUsers(updatedUsers);
      localStorage.setItem("admin_users", JSON.stringify(updatedUsers));
    }
  };

  // Modal Open Handlers
  const handleOpenAddProduct = () => {
    setEditingProductId(null);
    setProductForm({ name: "", category: "Groceries", price: "", oldPrice: "", stock: "" });
    setIsProductModalOpen(true);
  };

  const handleOpenEditProduct = (prod) => {
    setEditingProductId(prod.id);
    setProductForm({
      name: prod.name,
      category: prod.category,
      price: prod.price,
      oldPrice: prod.oldPrice,
      stock: prod.stock,
    });
    setIsProductModalOpen(true);
  };

  return (
    <div className="flex bg-gray-50 min-h-screen font-sans">
      <AdminSidebar />

      <main className="flex-1 p-8 space-y-8 overflow-x-hidden">
        
        {/* ================= STATS CARDS ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-emerald-500 text-white rounded-xl p-5 flex items-center justify-between shadow-sm">
            <div>
              <p className="text-xs font-medium opacity-90">Total Users</p>
              <h3 className="text-2xl font-bold mt-1">{users.length}</h3>
            </div>
            <Users size={32} className="opacity-80" />
          </div>

          <div className="bg-blue-500 text-white rounded-xl p-5 flex items-center justify-between shadow-sm">
            <div>
              <p className="text-xs font-medium opacity-90">Total Orders</p>
              <h3 className="text-2xl font-bold mt-1">{orders.length}</h3>
            </div>
            <ShoppingBag size={32} className="opacity-80" />
          </div>

          <div className="bg-indigo-600 text-white rounded-xl p-5 flex items-center justify-between shadow-sm">
            <div>
              <p className="text-xs font-medium opacity-90">Total Products</p>
              <h3 className="text-2xl font-bold mt-1">{products.length}</h3>
            </div>
            <Package size={32} className="opacity-80" />
          </div>

          <div className="bg-rose-500 text-white rounded-xl p-5 flex items-center justify-between shadow-sm">
            <div>
              <p className="text-xs font-medium opacity-90">Total Categories</p>
              <h3 className="text-2xl font-bold mt-1">8</h3>
            </div>
            <FolderTree size={32} className="opacity-80" />
          </div>
        </div>

        {/* ================= PRODUCTS TABLE ================= */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <h2 className="text-lg font-bold text-gray-800">Products</h2>
            <button
              onClick={handleOpenAddProduct}
              className="bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-semibold px-4 py-2.5 rounded-lg flex items-center gap-1.5 transition"
            >
              <Plus size={16} /> ADD PRODUCT
            </button>
          </div>

          {/* Search Bar */}
          <div className="flex justify-end pt-2">
            <div className="relative">
              <input
                type="text"
                placeholder="Search product..."
                value={productSearch}
                onChange={(e) => setProductSearch(e.target.value)}
                className="border border-gray-200 text-xs rounded-lg pl-8 pr-4 py-2 bg-gray-50 outline-none w-64 focus:border-emerald-500"
              />
              <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-gray-600">
              <thead className="bg-gray-50 uppercase text-[10px] text-gray-400 font-bold border-y border-gray-100">
                <tr>
                  <th className="p-3">PRODUCT</th>
                  <th className="p-3">CATEGORY</th>
                  <th className="p-3">PRICE</th>
                  <th className="p-3">STOCK</th>
                  <th className="p-3">RATING</th>
                  <th className="p-3 text-right">ACTION</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {products
                  .filter((p) => p.name.toLowerCase().includes(productSearch.toLowerCase()))
                  .map((prod) => (
                    <tr key={prod.id} className="hover:bg-gray-50/50">
                      <td className="p-3 flex items-center gap-3">
                        <div className="w-10 h-10 bg-gray-100 rounded border p-1 relative flex-shrink-0">
                          <img src={prod.image} alt="" className="object-cover w-full h-full" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-800 line-clamp-1">{prod.name}</h4>
                          <span className="text-[10px] text-gray-400">{prod.brand}</span>
                        </div>
                      </td>
                      <td className="p-3">{prod.category}</td>
                      <td className="p-3">
                        <span className="line-through text-gray-400 mr-1.5">₹{prod.oldPrice}</span>
                        <span className="font-bold text-blue-600">₹{prod.price}</span>
                      </td>
                      <td className="p-3 font-semibold text-blue-600">{prod.stock}</td>
                      <td className="p-3 flex text-amber-400">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={12} fill={i < prod.rating ? "currentColor" : "none"} />
                        ))}
                      </td>
                      <td className="p-3 text-right">
                        <div className="flex items-center justify-end gap-2 text-gray-400">
                          <button onClick={() => handleOpenEditProduct(prod)} className="hover:text-emerald-600"><Pencil size={15} /></button>
                          <button onClick={() => handleDeleteProduct(prod.id)} className="hover:text-red-600"><Trash2 size={15} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ================= ORDER STATUS CONTROL ================= */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-4">
          <h2 className="text-lg font-bold text-gray-800">Order Status Control</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-gray-600">
              <thead className="bg-gray-50 uppercase text-[10px] text-gray-400 font-bold border-y border-gray-100">
                <tr>
                  <th className="p-3">ORDER ID</th>
                  <th className="p-3">CUSTOMER</th>
                  <th className="p-3">AMOUNT</th>
                  <th className="p-3">DATE</th>
                  <th className="p-3">STATUS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {orders.map((ord) => (
                  <tr key={ord.id}>
                    <td className="p-3 font-bold text-gray-800">{ord.id}</td>
                    <td className="p-3">{ord.user}</td>
                    <td className="p-3 font-semibold text-emerald-600">₹{ord.amount}</td>
                    <td className="p-3">{ord.date}</td>
                    <td className="p-3">
                      <select
                        value={ord.status}
                        onChange={(e) => handleStatusChange(ord.id, e.target.value)}
                        className={`text-xs font-semibold px-2.5 py-1 rounded-md outline-none border cursor-pointer ${
                          ord.status === "Delivered"
                            ? "bg-green-50 text-green-600 border-green-200"
                            : ord.status === "Processing"
                            ? "bg-blue-50 text-blue-600 border-blue-200"
                            : "bg-amber-50 text-amber-600 border-amber-200"
                        }`}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Processing">Processing</option>
                        <option value="Delivered">Delivered</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ================= USERS LIST ================= */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-bold text-gray-800">Users List</h2>
            <div className="relative">
              <input
                type="text"
                placeholder="Search user..."
                value={userSearch}
                onChange={(e) => setUserSearch(e.target.value)}
                className="border border-gray-200 text-xs rounded-lg pl-8 pr-4 py-2 bg-gray-50 outline-none w-56 focus:border-emerald-500"
              />
              <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-gray-600">
              <thead className="bg-gray-50 uppercase text-[10px] text-gray-400 font-bold border-y border-gray-100">
                <tr>
                  <th className="p-3">USER</th>
                  <th className="p-3">PHONE</th>
                  <th className="p-3">CREATED</th>
                  <th className="p-3 text-right">ACTION</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {users
                  .filter((u) => u.name.toLowerCase().includes(userSearch.toLowerCase()))
                  .map((u) => (
                    <tr key={u.id}>
                      <td className="p-3 flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 font-bold flex items-center justify-center">
                          {u.name[0]}
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-800">{u.name}</h4>
                          <span className="text-[10px] text-gray-400">{u.email}</span>
                        </div>
                      </td>
                      <td className="p-3">{u.phone}</td>
                      <td className="p-3">{u.created}</td>
                      <td className="p-3 text-right">
                        <button
                          onClick={() => handleDeleteUser(u.id)}
                          className="border border-red-200 text-red-500 hover:bg-red-50 px-2.5 py-1 rounded text-[11px] font-semibold transition"
                        >
                          DELETE
                        </button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>

      </main>

      {/* ================= ADD/EDIT PRODUCT MODAL ================= */}
      {isProductModalOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6 relative shadow-xl space-y-4">
            <button onClick={() => setIsProductModalOpen(false)} className="absolute top-4 right-4 text-gray-400 hover:text-black">
              <X size={18} />
            </button>
            <h3 className="font-bold text-gray-800">{editingProductId ? "Edit Product" : "Add New Product"}</h3>
            <form onSubmit={handleSaveProduct} className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-gray-600">Product Name *</label>
                <input
                  type="text"
                  required
                  value={productForm.name}
                  onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                  className="w-full border rounded-lg p-2 text-xs outline-none focus:border-emerald-500 mt-1"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-600">Category</label>
                <select
                  value={productForm.category}
                  onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                  className="w-full border rounded-lg p-2 text-xs outline-none focus:border-emerald-500 mt-1"
                >
                  <option value="Groceries">Groceries</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Fashion">Fashion</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-gray-600">Price (₹) *</label>
                  <input
                    type="number"
                    required
                    value={productForm.price}
                    onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                    className="w-full border rounded-lg p-2 text-xs outline-none focus:border-emerald-500 mt-1"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-600">Old Price (₹)</label>
                  <input
                    type="number"
                    value={productForm.oldPrice}
                    onChange={(e) => setProductForm({ ...productForm, oldPrice: e.target.value })}
                    className="w-full border rounded-lg p-2 text-xs outline-none focus:border-emerald-500 mt-1"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-600">Stock Quantity *</label>
                <input
                  type="number"
                  required
                  value={productForm.stock}
                  onChange={(e) => setProductForm({ ...productForm, stock: e.target.value })}
                  className="w-full border rounded-lg p-2 text-xs outline-none focus:border-emerald-500 mt-1"
                />
              </div>
              <button type="submit" className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-2.5 rounded-lg text-xs mt-2 transition">
                {editingProductId ? "Update Product" : "Save Product"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}