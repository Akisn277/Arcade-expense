"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null; // 🔑 prevents hydration mismatch

  async function logout() {
    await fetch("/api/logout", { method: "POST" });
    window.location.href = "/login";
  }

  return (
    <nav className="flex justify-between items-center px-8 py-4 border-b border-gray-700">
      <div className="flex items-center gap-6">
        <span className="text-xl font-bold">🎮 Arcade Expense</span>

        <Link href="/dashboard" className="hover:text-yellow-400">
          Dashboard
        </Link>
        <a href="#budget" className="hover:text-yellow-400">
          Budget
        </a>
        <a href="#expenses" className="hover:text-yellow-400">
          Expenses
        </a>
        <a href="#chart" className="hover:text-yellow-400">
          Chart
        </a>
      </div>

      <button
        onClick={logout}
        className="bg-red-500 px-4 py-2 text-black font-bold hover:bg-red-600"
      >
        LOGOUT
      </button>
    </nav>
  );
}
