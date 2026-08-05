"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const router = useRouter();

  const handleSubmit = async () => {
    if (!email) {
      alert("Please enter your email");
      return;
    }

    try {
      const res = await fetch("/api/send-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (data.success) {
        router.push(`/verify-otp?email=${email}`);
      } else {
        alert(data.message || "Failed to send OTP");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f7f7] flex items-center justify-center">
      <div className="w-[380px] bg-white border border-gray-300 rounded-md p-8 text-center shadow-sm">

        <div className="relative text-5xl mb-3">
          🔒
          <span className="absolute top-6 right-[135px] w-5 h-5 rounded-full bg-sky-500 text-white text-xs flex items-center justify-center">
            ?
          </span>
        </div>

        <h2 className="text-2xl font-semibold text-gray-800 mb-2">
          Forgot Password
        </h2>

        <p className="text-sm text-gray-500 leading-5 mb-6">
          Enter your registered email address and we'll send you a
          One-Time Password (OTP) to reset your password.
        </p>

        <input
          type="email"
          placeholder="Email Id"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full h-11 border border-gray-300 rounded-md px-3 outline-none focus:border-emerald-500 mb-4"
        />

        <button
          onClick={handleSubmit}
          className="w-full h-11 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-md transition"
        >
          SEND OTP
        </button>

        <Link
          href="/login"
          className="block mt-5 text-sm text-gray-600 hover:text-black"
        >
          ← Back to login
        </Link>
      </div>
    </div>
  );
}