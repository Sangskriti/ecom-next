"use client";

import { useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";

function VerifyOtpForm() {
  const [otp, setOtp] = useState("");
  const searchParams = useSearchParams();
  const router = useRouter();

  const email = searchParams.get("email");

  const handleVerify = async (e) => {
    e.preventDefault();
    const res = await fetch("/api/verify-otp", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        otp,
      }),
    });

    const data = await res.json();

    if (data.success) {
      router.push(`/reset-password?email=${email}`);
    } else {
      alert(data.message);
    }
  };

  return (
    <div className="w-[380px] bg-white border rounded-md p-8 shadow-sm">
      <h2 className="text-2xl font-semibold text-center mb-2">
        Verify OTP
      </h2>

      <p className="text-sm text-gray-500 text-center mb-6">
        Enter the 6-digit OTP sent to your email
      </p>

      <input
        type="text"
        maxLength={6}
        value={otp}
        onChange={(e) =>
          setOtp(e.target.value.replace(/\D/g, ""))
        }
        placeholder="Enter OTP"
        className="w-full h-11 border border-gray-300 rounded-md px-3 mb-4 text-center tracking-widest text-lg focus:outline-none focus:ring-1 focus:ring-emerald-500"
      />

      <button
        onClick={handleVerify}
        className="w-full h-11 bg-emerald-500 hover:bg-emerald-600 transition text-white font-medium rounded-md"
      >
        VERIFY OTP
      </button>
    </div>
  );
}


export default function VerifyOtp() {
  return (
    <div className="min-h-screen bg-[#f7f7f7] flex items-center justify-center">
      <Suspense fallback={<div className="text-gray-500">Loading...</div>}>
        <VerifyOtpForm />
      </Suspense>
    </div>
  );
}