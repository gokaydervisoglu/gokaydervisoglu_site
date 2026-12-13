import { NextRequest, NextResponse } from "next/server";
import * as cookie from "cookie";
import { expectedAuthToken, safeEqual } from "@/utils/authToken";

export async function POST(request: NextRequest) {
  let password: unknown;
  try {
    ({ password } = await request.json());
  } catch {
    return NextResponse.json({ message: "Invalid request" }, { status: 400 });
  }
  const correctPassword = process.env.PAGE_ACCESS_PASSWORD;
  const token = expectedAuthToken();

  if (!correctPassword || !token) {
    console.error("PAGE_ACCESS_PASSWORD environment variable is not set");
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }

  if (typeof password === "string" && password.length <= 256 && safeEqual(password, correctPassword)) {
    const response = NextResponse.json({ success: true }, { status: 200 });

    response.headers.set(
      "Set-Cookie",
      cookie.serialize("authToken", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        maxAge: 60 * 60,
        sameSite: "strict",
        path: "/",
      }),
    );

    return response;
  } else {
    return NextResponse.json({ message: "Incorrect password" }, { status: 401 });
  }
}
