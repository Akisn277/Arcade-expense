import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST(req: Request) {
  const { index } = await req.json();
  const cookieStore = await cookies();

  const expenses = JSON.parse(
    cookieStore.get("expenses")?.value || "[]"
  );

  expenses.splice(index, 1);

  const response = NextResponse.json({ success: true });
  response.cookies.set("expenses", JSON.stringify(expenses));

  return response;
}
