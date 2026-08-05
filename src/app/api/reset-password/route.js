import { NextResponse } from "next/server";
import { otpStore } from "@/lib/otpStore";


export async function POST(req) {
  try {
    const { email, password } = await req.json();

    
    if (!email || !password) {
      return NextResponse.json(
        {
          success: false,
          message: "Email and new password are required",
        },
        { status: 400 }
      );
    }

    
    if (password.length < 6) {
      return NextResponse.json(
        {
          success: false,
          message: "Password must be at least 6 characters long",
        },
        { status: 400 }
      );
    }

    
    const otpData = otpStore.get(email);

    if (!otpData || !otpData.verified) {
      return NextResponse.json(
        {
          success: false,
          message: "OTP verification required before resetting password",
        },
        { status: 400 }
      );
    }

    
    otpStore.delete(email);

    return NextResponse.json(
      {
        success: true,
        message: "Password Reset Successful",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Reset Password Error:", error);
    return NextResponse.json(
      {
        success: false,
        message: error.message || "Internal Server Error",
      },
      { status: 500 }
    );
  }
}