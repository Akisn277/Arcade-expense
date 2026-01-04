"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ArcadeCard from "../../components/ArcadeCard";
import SpendingChart from "../../components/SpendingChart";

export default function DashboardClient({
  user,
  budget,
  totalSpent,
  xp,
  streak,
  expenses,
}: {
  user: string;
  budget: number;
  totalSpent: number;
  xp: number;
  streak: number;
  expenses: {
    amount: number;
    purpose: string;
    date: string;
  }[];
}) {
  const router = useRouter();

  const [newBudget, setNewBudget] = useState("");
  const [expense, setExpense] = useState("");
  const [purpose, setPurpose] = useState("");
  const [filter, setFilter] = useState("ALL");

  const filteredExpenses =
    filter === "ALL"
      ? expenses
      : expenses.filter(
          (e) => e.purpose.toLowerCase() === filter.toLowerCase()
        );

  async function saveBudget() {
    if (!newBudget || Number(newBudget) <= 0) return;

    await fetch("/api/budget", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ budget: Number(newBudget) }),
    });

    setNewBudget("");
    router.refresh();
  }

  async function addExpense() {
    if (!expense || Number(expense) <= 0) return;

    await fetch("/api/expense", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        amount: Number(expense),
        purpose: purpose || "Other",
      }),
    });

    setExpense("");
    setPurpose("");
    router.refresh();
  }

  async function deleteExpense(index: number) {
    await fetch("/api/expense/delete", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ index }),
    });
    router.refresh();
  }

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-xl mb-1">🎮 Dashboard</h1>
      <p className="mb-4 text-sm opacity-80">Welcome, {user}</p>

      <div className="grid md:grid-cols-4 gap-4 mb-6">
        <ArcadeCard title="DAILY BUDGET">₹ {budget}</ArcadeCard>
        <ArcadeCard title="TOTAL SPENT">₹ {totalSpent}</ArcadeCard>
        <ArcadeCard title="XP EARNED">⭐ {xp}</ArcadeCard>
        <ArcadeCard title="🔥 STREAK">{streak} days</ArcadeCard>
      </div>

      <ArcadeCard title="SET DAILY BUDGET">
        <div className="flex gap-3">
          <input
            type="number"
            value={newBudget}
            onChange={(e) => setNewBudget(e.target.value)}
            className="p-1.5 text-black w-full text-sm"
            placeholder="Enter budget"
          />
          <button
            onClick={saveBudget}
            className="bg-arcadeGreen px-3 py-1.5 text-sm"
          >
            SAVE
          </button>
        </div>
      </ArcadeCard>

      <div className="mt-6">
        <ArcadeCard title="ADD EXPENSE">
          <input
            className="p-1.5 text-black w-full mb-2 text-sm"
            placeholder="Purpose (Food, Travel...)"
            value={purpose}
            onChange={(e) => setPurpose(e.target.value)}
          />
          <input
            type="number"
            value={expense}
            onChange={(e) => setExpense(e.target.value)}
            className="p-1.5 text-black w-full mb-2 text-sm"
            placeholder="Amount"
          />
          <button
            onClick={addExpense}
            className="bg-arcadeRed px-3 py-1.5 w-full text-sm"
          >
            ADD EXPENSE
          </button>
        </ArcadeCard>
      </div>

      <div className="mt-6 mb-3">
        <label className="mr-3 text-sm">Filter:</label>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="p-1.5 text-black text-sm"
        >
          <option value="ALL">All</option>
          <option value="Food">Food</option>
          <option value="Travel">Travel</option>
          <option value="Shopping">Shopping</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <ArcadeCard title="PAST EXPENSES">
        {filteredExpenses.length === 0 ? (
          <p className="text-sm">No expenses yet.</p>
        ) : (
          <ul className="space-y-1">
            {filteredExpenses.map((e, i) => (
              <li
                key={i}
                className="flex justify-between items-center border-b border-gray-700 py-1 text-sm"
              >
                <span>{e.purpose}</span>
                <span>₹ {e.amount}</span>
                <span className="opacity-70">{e.date}</span>
                <button
                  onClick={() => deleteExpense(i)}
                  className="text-red-400"
                >
                  ❌
                </button>
              </li>
            ))}
          </ul>
        )}
      </ArcadeCard>

      <div className="mt-8">
        <ArcadeCard title="SPENDING CHART">
          {expenses.length === 0 ? (
            <p className="text-sm">No data yet.</p>
          ) : (
            <SpendingChart expenses={expenses} />
          )}
        </ArcadeCard>
      </div>
    </main>
  );
}
