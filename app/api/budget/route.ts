import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { budget } = await req.json();

  const response = NextResponse.json({ success: true });
  response.cookies.set("budget", budget);

  return response;
}
