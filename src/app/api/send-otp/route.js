import { NextResponse } from "next/server";
import { Resend } from "resend";
import { otpStore } from "@/lib/otpStore";


export const dynamic = "force-dynamic";

export async function POST(req) {
  try {
    const { email } = await req.json();

    if (!email) {
      return NextResponse.json(
        { success: false, message: "Email is required" },
        { status: 400 }
      );
    }

    
    const resend = new Resend(process.env.RESEND_API_KEY);

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    otpStore.set(email, {
      otp,
      expires: Date.now() + 5 * 60 * 1000,
      verified: false,
    });

    const data = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: [email],
      subject: "Password Reset OTP",
      html: `
        <h2>Password Reset OTP</h2>
        <h1>${otp}</h1>
        <p>This OTP is valid for 5 minutes.</p>
      `,
    });

    return NextResponse.json({
      success: true,
      message: "OTP Sent Successfully",
    });
  } catch (error) {
    console.error("Resend API Error details:", error);
    return NextResponse.json(
      {
        success: false,
        message: error.message || "Failed to send email",
      },
      { status: 500 }
    );
  }
}