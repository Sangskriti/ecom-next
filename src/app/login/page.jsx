"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();

  // Form Field States
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // UI States
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Helper for Email Validation
  const isValidEmail = (emailStr) => {
    return /\S+@\S+\.\S+/.test(emailStr);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    // ================= VALIDATION =================
    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (!isValidEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!password) {
      setError("Please enter your password.");
      return;
    }

    // ================= SUCCESS HANDLING =================
    setSuccess("Login Successful! Redirecting to Profile...");

    setEmail("");
    setPassword("");

    // 1.5 Seconds পর Profile পেজে নিয়ে যাবে
    setTimeout(() => {
      router.push("/profile");
    }, 1500);
  };

  // Google Login Handler
  const handleGoogleLogin = () => {
    setSuccess("Google Login Successful! Redirecting...");
    setTimeout(() => {
      router.push("/profile");
    }, 1500);
  };

  return (
    <div className="relative min-h-[700px] flex items-center justify-center bg-white overflow-hidden">
      {/* Background Shapes */}
      <div className="absolute -left-40 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-teal-100 opacity-50" />
      <div className="absolute -right-40 top-20 w-80 h-80 rounded-full bg-teal-100 opacity-50" />

      <div className="w-full max-w-md bg-white border rounded-md p-8 shadow-sm relative z-10">
        <h2 className="text-center text-xl font-semibold mb-6">
          Login to your account
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* EMAIL INPUT */}
          <div>
            <input
              type="text"
              placeholder="Email Id"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border rounded px-4 py-3 outline-none focus:border-emerald-500 text-sm"
            />
          </div>

          {/* PASSWORD INPUT WITH TOGGLE */}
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

          <p className="text-sm text-gray-500 mt-2">
            <Link href="/forgotpassword" className="hover:underline">
              Forgot Password?
            </Link>
          </p>

          <button
            type="submit"
            className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3 rounded transition text-sm"
          >
            LOGIN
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

        <p className="text-center text-sm text-gray-500 mt-4">
          Not Registered ?{" "}
          <Link href="/register" className="text-emerald-500 font-medium hover:underline">
            Sign Up
          </Link>
        </p>

        <p className="text-center text-sm text-gray-500 mt-2">
          Or continue with social account
        </p>

        <button
          type="button"
          onClick={handleGoogleLogin}
          className="w-full mt-4 border bg-gray-50 py-3 rounded flex items-center justify-center gap-2 font-medium hover:bg-gray-100 text-sm text-gray-700 transition"
        >
          <span className="text-red-500 font-bold">G</span>
          LOGIN WITH GOOGLE
        </button>
      </div>
    </div>
  );
}