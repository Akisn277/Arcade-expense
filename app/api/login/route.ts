import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { username } = await req.json();

  const response = NextResponse.json({ success: true });
  response.cookies.set("user", username, {
    httpOnly: true,
  });

  return response;
}
