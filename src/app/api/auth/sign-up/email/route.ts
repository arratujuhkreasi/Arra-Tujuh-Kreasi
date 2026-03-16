import { NextRequest, NextResponse } from "next/server";
import { registerUser, createSession } from "@/lib/auth-server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, password, role = "customer" } = body;

    if (!name || !email || !password) {
      return NextResponse.json(
        { message: "Name, email, and password are required" },
        { status: 400 }
      );
    }

    const user = await registerUser(name, email, password, role);

    const sessionToken = await createSession(user);

    const response = NextResponse.json({
      user,
      sessionToken,
    });

    response.cookies.set("session", sessionToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return response;
  } catch (error) {
    console.error("Registration error:", error);
    if (error instanceof Error && error.message === "Email already registered") {
      return NextResponse.json(
        { message: "Email already registered" },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
