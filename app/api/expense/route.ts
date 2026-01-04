import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST(req: Request) {
  const { amount, purpose } = await req.json();
  const store = await cookies();

  const safeAmount = Number(amount);
  if (!safeAmount || safeAmount <= 0) {
    return NextResponse.json({ success: false });
  }

  const expenses = JSON.parse(store.get("expenses")?.value || "[]");
  const xp = Number(store.get("xp")?.value || 0);
  const streak = Number(store.get("streak")?.value || 0);
  const lastDate = store.get("lastExpenseDate")?.value;

  const today = new Date().toISOString().slice(0, 10);

  let newStreak = streak;
  let newXp = xp;

  if (lastDate !== today) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const y = yesterday.toISOString().slice(0, 10);

    newStreak = lastDate === y ? streak + 1 : 1;

    if (newStreak % 7 === 0) {
      newXp += 50; // streak bonus
    }
  }

  expenses.unshift({
    amount: safeAmount,
    purpose: purpose || "Other",
    date: today,
  });

  store.set("expenses", JSON.stringify(expenses));
  store.set("xp", String(newXp + safeAmount)); // 1 XP = ₹1
  store.set("streak", String(newStreak));
  store.set("lastExpenseDate", today);

  return NextResponse.json({ success: true });
}
