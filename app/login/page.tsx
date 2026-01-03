"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");

  async function handleLogin() {
    await fetch("/api/login", {
      method: "POST",
      body: JSON.stringify({ username }),
    });
    router.push("/dashboard");
  }

  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="border-4 border-arcadeRed bg-arcadeCard p-8 shadow-neon">
        <h1 className="text-xl mb-6">LOGIN</h1>

        <input
          placeholder="Username"
          className="w-full p-2 mb-4 text-black"
          onChange={(e) => setUsername(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="w-full bg-arcadeYellow text-black p-2"
        >
          START GAME
        </button>
      </div>
    </main>
  );
}
