"use client";

import { useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";

function ResetPasswordForm() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const searchParams = useSearchParams();
  const router = useRouter();

  const email = searchParams.get("email");

  const handleReset = async (e) => {
    e.preventDefault(); 

    if (!password || !confirmPassword) {
      alert("Please enter both password fields.");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/reset-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        alert("Password Updated Successfully");
        router.push("/login");
      } else {
        alert(data.message || "Failed to reset password");
      }
    } catch (error) {
      console.error("Reset Password Error:", error);
      alert("Something went wrong! Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="w-[400px] bg-white p-8 rounded-lg shadow">
        <h2 className="text-2xl font-bold mb-2 text-center">
          Reset Password
        </h2>

        {email && (
          <p className="text-sm text-gray-500 text-center mb-6">
            Resetting password for: <span className="font-semibold">{email}</span>
          </p>
        )}

        <form onSubmit={handleReset}>
          <input
            type="password"
            placeholder="New Password (min 6 characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border p-3 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-green-500"
            required
          />

          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full border p-3 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-green-500"
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-500 hover:bg-green-600 transition-colors text-white font-semibold p-3 rounded disabled:opacity-50"
          >
            {loading ? "RESETTING..." : "RESET PASSWORD"}
          </button>
        </form>
      </div>
    </div>
  );
}

// Suspense Boundary wrapping
export default function ResetPassword() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex justify-center items-center bg-gray-100">
          <p className="text-gray-500">Loading...</p>
        </div>
      }
    >
      <ResetPasswordForm />
    </Suspense>
  );
}