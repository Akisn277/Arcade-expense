import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import DashboardClient from "./page.client";

export default async function DashboardServer() {
  // App Router cookies ARE async
  const cookieStore = await cookies();

  const user = cookieStore.get("user")?.value;
  if (!user) redirect("/login");

  const budget = Number(cookieStore.get("budget")?.value || 0);
  
  const streak = Number(cookieStore.get("streak")?.value || 0);

  const expenses = JSON.parse(
    cookieStore.get("expenses")?.value || "[]"
  ) as {
    amount: number;
    purpose: string;
    date: string;
  }[];

 const totalSpent = expenses.reduce(
  (sum, e) => sum + Number(e.amount || 0),
  0
);

const xp = Math.max(0, budget - totalSpent);


  return (
    <DashboardClient
      user={user}
      budget={budget}
      totalSpent={totalSpent}
      xp={xp}
      streak={streak}
      expenses={expenses}
    />
  );
}
