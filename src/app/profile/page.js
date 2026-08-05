"use client";

import { useState } from "react";
import Image from "next/image";
import { 
  User, 
  MapPin, 
  Heart, 
  ShoppingBag, 
  LogOut, 
  LayoutDashboard, 
  Package, 
  Users, 
  Plus, 
  Pencil, 
  Trash2, 
  Search, 
  Star 
} from "lucide-react";

export default function ProfilePage() {
  // Active Navigation Tab State
  const [activeTab, setActiveTab] = useState("My Profile");

  // User Profile State (Editable)
  const [userProfile, setUserProfile] = useState({
    fullName: "SULAGNA MUKHERJEE",
    email: "advanceduitechniques@gmail.com",
    phone: "+91 98737-98202",
  });

  // Password Change Form State
  const [passwords, setPasswords] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  // Mock Admin States
  const [products] = useState([
    { id: 1, name: "Surf Excel Liquid", category: "Groceries", price: 199, stock: 7480, rating: 4 },
    { id: 2, name: "Saffola Gold Oil", category: "Groceries", price: 220, stock: 14583, rating: 5 },
  ]);

  // Handle Profile Update Submit
  const handleProfileUpdate = (e) => {
    e.preventDefault();
    alert("Profile Updated Successfully!");
  };

  // Handle Password Change Submit
  const handlePasswordChange = (e) => {
    e.preventDefault();

    if (!passwords.oldPassword || !passwords.newPassword || !passwords.confirmPassword) {
      alert("Please fill in all password fields!");
      return;
    }

    if (passwords.newPassword !== passwords.confirmPassword) {
      alert("New Password and Confirm Password do not match!");
      return;
    }

    alert("Password Changed Successfully!");
    setPasswords({ oldPassword: "", newPassword: "", confirmPassword: "" });
  };

  return (
    <div className="bg-gray-50 min-h-screen py-10 font-sans">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 items-start">
        
        {/* ================= LEFT SIDEBAR ================= */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          {/* User Profile Header */}
          <div className="p-6 text-center border-b border-gray-100">
            <div className="w-20 h-20 mx-auto relative mb-3">
              <div className="w-full h-full rounded-full border-2 border-gray-100 flex items-center justify-center bg-gray-50 overflow-hidden">
                <Image
                  src="/logo.png"
                  alt="Profile Logo"
                  width={60}
                  height={60}
                  className="object-contain"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
                <User size={36} className="text-gray-400" />
              </div>
            </div>
            
            <h2 className="font-bold text-gray-800 text-sm uppercase tracking-wide">
              {userProfile.fullName}
            </h2>
            <p className="text-xs text-gray-400 mt-1 truncate max-w-[200px] mx-auto">
              {userProfile.email}
            </p>
          </div>

          {/* Navigation Links */}
          <nav className="p-3 space-y-1 text-sm font-medium">
            {[
              { name: "My Profile", icon: User },
              { name: "Address", icon: MapPin },
              { name: "My List", icon: Heart },
              { name: "My Orders", icon: ShoppingBag },
              { name: "Admin Dashboard", icon: LayoutDashboard }, // Added Admin Dashboard
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.name;
              const isAdminTab = tab.name === "Admin Dashboard";

              return (
                <button
                  key={tab.name}
                  onClick={() => setActiveTab(tab.name)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-left ${
                    isActive
                      ? "text-[#00C292] bg-[#f2fcf8] font-semibold border-l-4 border-[#00C292]"
                      : isAdminTab 
                        ? "text-purple-600 hover:bg-purple-50 font-semibold" 
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-800"
                  }`}
                >
                  <Icon size={18} className={isActive ? "text-[#00C292]" : isAdminTab ? "text-purple-600" : "text-gray-500"} />
                  <span>{tab.name}</span>
                </button>
              );
            })}

            {/* Logout Button */}
            <button
              onClick={() => alert("Logged out successfully!")}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-600 hover:bg-red-50 hover:text-red-600 transition-all text-left mt-4"
            >
              <LogOut size={18} className="text-gray-500 hover:text-red-600" />
              <span>Logout</span>
            </button>
          </nav>
        </div>

        {/* ================= RIGHT CONTENT AREA ================= */}
        <div className="md:col-span-3 space-y-8">
          
          {/* TAB 1: MY PROFILE */}
          {activeTab === "My Profile" && (
            <>
              {/* Profile Card */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h1 className="text-lg font-bold text-gray-800">My Profile</h1>
                    <p className="text-xs text-gray-400 mt-0.5">
                      All your account information in one place
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      const passwordSection = document.getElementById("change-password-section");
                      passwordSection?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="text-[#00C292] border border-[#00C292] hover:bg-[#00C292] hover:text-white px-4 py-2 rounded-lg text-xs font-semibold transition-all"
                  >
                    Change Password
                  </button>
                </div>

                <form onSubmit={handleProfileUpdate} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="relative">
                      <label className="text-[11px] font-semibold text-gray-500 absolute -top-2.5 left-3 bg-white px-1 z-10">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={userProfile.fullName}
                        onChange={(e) =>
                          setUserProfile({ ...userProfile, fullName: e.target.value })
                        }
                        className="w-full border border-gray-200 rounded-lg p-3 text-sm focus:outline-none focus:border-[#00C292] bg-blue-50/20 font-medium text-gray-800"
                      />
                    </div>

                    <div className="relative">
                      <label className="text-[11px] font-semibold text-gray-500 absolute -top-2.5 left-3 bg-white px-1 z-10">
                        Email
                      </label>
                      <input
                        type="email"
                        value={userProfile.email}
                        onChange={(e) =>
                          setUserProfile({ ...userProfile, email: e.target.value })
                        }
                        className="w-full border border-gray-200 rounded-lg p-3 text-sm focus:outline-none focus:border-[#00C292] text-gray-500"
                      />
                    </div>

                    <div className="relative md:col-span-1">
                      <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden focus-within:border-[#00C292]">
                        <div className="flex items-center gap-1 bg-gray-50 px-3 py-3 border-r border-gray-200 text-sm text-gray-600">
                          <span>🇮🇳</span>
                          <span className="text-xs">▼</span>
                        </div>
                        <input
                          type="text"
                          value={userProfile.phone}
                          onChange={(e) =>
                            setUserProfile({ ...userProfile, phone: e.target.value })
                          }
                          className="w-full p-3 text-sm focus:outline-none text-gray-700 font-medium"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <button
                      type="submit"
                      className="bg-[#00C292] hover:bg-[#00a87e] text-white font-semibold px-8 py-3 rounded-lg text-sm transition-colors shadow-sm"
                    >
                      Update Profile
                    </button>
                  </div>
                </form>
              </div>

              {/* Change Password Card */}
              <div
                id="change-password-section"
                className="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
              >
                <div className="mb-6">
                  <h2 className="text-lg font-bold text-gray-800">Change Password</h2>
                  <p className="text-xs text-gray-400 mt-0.5">Update Your Password</p>
                </div>

                <form onSubmit={handlePasswordChange} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="password"
                      placeholder="Old Password"
                      value={passwords.oldPassword}
                      onChange={(e) =>
                        setPasswords({ ...passwords, oldPassword: e.target.value })
                      }
                      className="w-full border border-gray-200 rounded-lg p-3 text-sm focus:outline-none focus:border-[#00C292]"
                    />
                    <input
                      type="password"
                      placeholder="New Password"
                      value={passwords.newPassword}
                      onChange={(e) =>
                        setPasswords({ ...passwords, newPassword: e.target.value })
                      }
                      className="w-full border border-gray-200 rounded-lg p-3 text-sm focus:outline-none focus:border-[#00C292]"
                    />
                    <input
                      type="password"
                      placeholder="Confirm Password"
                      value={passwords.confirmPassword}
                      onChange={(e) =>
                        setPasswords({ ...passwords, confirmPassword: e.target.value })
                      }
                      className="w-full border border-gray-200 rounded-lg p-3 text-sm focus:outline-none focus:border-[#00C292]"
                    />
                  </div>

                  <div>
                    <button
                      type="submit"
                      className="bg-[#00C292] hover:bg-[#00a87e] text-white font-semibold px-8 py-3 rounded-lg text-sm transition-colors shadow-sm"
                    >
                      Change Password
                    </button>
                  </div>
                </form>
              </div>
            </>
          )}

          {/* TAB 2: ADDRESS */}
          {activeTab === "Address" && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-4">
              <h2 className="text-lg font-bold text-gray-800">My Addresses</h2>
              <p className="text-xs text-gray-400">Manage your shipping addresses here.</p>
              <div className="border border-dashed border-gray-300 rounded-lg p-6 text-center text-gray-500 text-sm">
                No saved address found. <button className="text-[#00C292] font-semibold underline">Add New Address</button>
              </div>
            </div>
          )}

          {/* TAB 3: MY LIST */}
          {activeTab === "My List" && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-4">
              <h2 className="text-lg font-bold text-gray-800">My Wishlist</h2>
              <p className="text-xs text-gray-400">Products saved for later.</p>
              <div className="border border-dashed border-gray-300 rounded-lg p-6 text-center text-gray-500 text-sm">
                Your wishlist is empty.
              </div>
            </div>
          )}

          {/* TAB 4: MY ORDERS */}
          {activeTab === "My Orders" && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-4">
              <h2 className="text-lg font-bold text-gray-800">My Orders</h2>
              <p className="text-xs text-gray-400">Check the status of your recent orders.</p>
              <div className="border border-dashed border-gray-300 rounded-lg p-6 text-center text-gray-500 text-sm">
                No active orders found.
              </div>
            </div>
          )}

          {/* TAB 5: ADMIN DASHBOARD */}
          {activeTab === "Admin Dashboard" && (
            <div className="space-y-6">
              {/* Stats Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-emerald-500 text-white rounded-xl p-4 flex items-center justify-between">
                  <div>
                    <p className="text-xs opacity-90">Total Users</p>
                    <h3 className="text-xl font-bold mt-1">1,248</h3>
                  </div>
                  <Users size={28} />
                </div>
                <div className="bg-blue-500 text-white rounded-xl p-4 flex items-center justify-between">
                  <div>
                    <p className="text-xs opacity-90">Total Orders</p>
                    <h3 className="text-xl font-bold mt-1">452</h3>
                  </div>
                  <ShoppingBag size={28} />
                </div>
                <div className="bg-purple-600 text-white rounded-xl p-4 flex items-center justify-between">
                  <div>
                    <p className="text-xs opacity-90">Total Products</p>
                    <h3 className="text-xl font-bold mt-1">{products.length}</h3>
                  </div>
                  <Package size={28} />
                </div>
              </div>

              {/* Admin Products Table */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-lg font-bold text-gray-800">Admin Control Panel</h2>
                    <p className="text-xs text-gray-400">Manage store inventory</p>
                  </div>
                  <button className="bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 transition">
                    <Plus size={16} /> Add Product
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-gray-600">
                    <thead className="bg-gray-50 uppercase text-[10px] text-gray-400 font-bold border-y border-gray-100">
                      <tr>
                        <th className="p-3">Product Name</th>
                        <th className="p-3">Category</th>
                        <th className="p-3">Price</th>
                        <th className="p-3">Stock</th>
                        <th className="p-3 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {products.map((p) => (
                        <tr key={p.id}>
                          <td className="p-3 font-semibold text-gray-800">{p.name}</td>
                          <td className="p-3">{p.category}</td>
                          <td className="p-3 font-bold text-blue-600">₹{p.price}</td>
                          <td className="p-3">{p.stock}</td>
                          <td className="p-3 text-right">
                            <div className="flex items-center justify-end gap-2 text-gray-400">
                              <button className="hover:text-emerald-600"><Pencil size={15} /></button>
                              <button className="hover:text-red-600"><Trash2 size={15} /></button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}