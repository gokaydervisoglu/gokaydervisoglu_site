import { NextRequest, NextResponse } from "next/server";
import * as cookie from "cookie";
import { expectedAuthToken, safeEqual } from "@/utils/authToken";

export async function GET(request: NextRequest) {
  const cookieHeader = request.headers.get("cookie") || "";
  const cookies = cookie.parse(cookieHeader);
  const token = expectedAuthToken();

  if (token && typeof cookies.authToken === "string" && safeEqual(cookies.authToken, token)) {
    return NextResponse.json({ authenticated: true }, { status: 200 });
  } else {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
}
