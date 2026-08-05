import { NextResponse } from "next/server";
import { otpStore } from "@/lib/otpStore";

export async function POST(req) {
  try {
    const { email, otp } = await req.json();

    
    if (!email || !otp) {
      return NextResponse.json(
        {
          success: false,
          message: "Email and OTP are required",
        },
        { status: 400 }
      );
    }

    const otpData = otpStore.get(email);

    
    if (!otpData) {
      return NextResponse.json(
        {
          success: false,
          message: "OTP not found or expired",
        },
        { status: 400 }
      );
    }

    
    if (Date.now() > otpData.expires) {
      otpStore.delete(email); 
      return NextResponse.json(
        {
          success: false,
          message: "OTP has expired",
        },
        { status: 400 }
      );
    }

    
    if (String(otpData.otp).trim() !== String(otp).trim()) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid OTP",
        },
        { status: 400 }
      );
    }

    
    otpData.verified = true;
    otpStore.set(email, otpData);

    return NextResponse.json(
      {
        success: true,
        message: "OTP Verified Successfully",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Verify OTP Error:", error);
    return NextResponse.json(
      {
        success: false,
        message: error.message || "Internal Server Error",
      },
      { status: 500 }
    );
  }
}