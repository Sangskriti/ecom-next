"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();

  // Form Field States
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // UI States
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Email Validation Helper Function
  const isValidEmail = (emailStr) => {
    return /\S+@\S+\.\S+/.test(emailStr);
  };

  // Form Submit Handler
  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    // ================= VALIDATION =================
    if (!name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (!isValidEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!password) {
      setError("Please enter a password.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    // ================= SUCCESS HANDLING =================
    setSuccess("Registration Successful! Redirecting to Login...");

    // Clear inputs
    setName("");
    setEmail("");
    setPassword("");

    // Redirect to Login Page after 2 seconds
    setTimeout(() => {
      router.push("/login");
    }, 2000);
  };

  // Google Sign Up Handler
  const handleGoogleSignUp = () => {
    setSuccess("Google Sign Up Successful! Redirecting to Login...");
    setTimeout(() => {
      router.push("/login");
    }, 2000);
  };

  return (
    <div className="relative min-h-[700px] flex items-center justify-center bg-white overflow-hidden">
      {/* Background Decorative Circles */}
      <div className="absolute -left-40 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-teal-100 opacity-50" />
      <div className="absolute -right-40 top-20 w-80 h-80 rounded-full bg-teal-100 opacity-50" />

      <div className="w-full max-w-md bg-white border rounded-md p-8 shadow-sm relative z-10">
        <h2 className="text-center text-xl font-semibold mb-6">
          Register with a new account
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Full Name Input */}
          <div>
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border rounded px-4 py-3 outline-none focus:border-emerald-500 text-sm"
            />
          </div>

          {/* Email Input */}
          <div>
            <input
              type="text"
              placeholder="Email Id"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border rounded px-4 py-3 outline-none focus:border-emerald-500 text-sm"
            />
          </div>

          {/* Password Input with Toggle */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border rounded px-4 py-3 pr-10 outline-none focus:border-emerald-500 text-sm"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {/* REGISTER BUTTON */}
          <button
            type="submit"
            className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3 rounded transition text-sm"
          >
            REGISTER
          </button>
        </form>

        {/* ERROR MESSAGE DISPLAY */}
        {error && (
          <p className="text-red-500 text-xs text-center mt-3 font-medium bg-red-50 p-2 rounded border border-red-100">
            {error}
          </p>
        )}

        {/* SUCCESS MESSAGE DISPLAY */}
        {success && (
          <p className="text-emerald-600 text-xs text-center mt-3 font-medium bg-emerald-50 p-2 rounded border border-emerald-100">
            {success}
          </p>
        )}

        {/* LOGIN LINK */}
        <p className="text-center text-sm text-gray-500 mt-4">
          Already have an account?{" "}
          <Link href="/login" className="text-emerald-500 font-medium hover:underline">
            Login
          </Link>
        </p>

        <p className="text-center text-sm text-gray-500 mt-2">
          Or continue with social account
        </p>

        {/* GOOGLE SIGN UP BUTTON */}
        <button
          type="button"
          onClick={handleGoogleSignUp}
          className="w-full mt-4 border bg-gray-50 py-3 rounded flex items-center justify-center gap-2 font-medium hover:bg-gray-100 text-sm text-gray-700 transition"
        >
          <span className="text-red-500 font-bold">G</span>
          SIGN UP WITH GOOGLE
        </button>
      </div>
    </div>
  );
}