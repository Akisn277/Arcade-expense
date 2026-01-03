import ArcadeCard from "../components/ArcadeCard";

export default function Home() {
  return (
    <main className="min-h-screen p-8">
      <h1 className="text-center text-3xl mb-12">
        🎮 Arcade Expense Tracker
      </h1>

      <div className="grid gap-8 md:grid-cols-2">
        <ArcadeCard title="HOW IT WORKS">
          <ol className="space-y-4">
            <li>01 — Set daily budget</li>
            <li>02 — Add expenses</li>
            <li>03 — Save money</li>
            <li>04 — Earn XP</li>
            <li>05 — Maintain streaks</li>
          </ol>
        </ArcadeCard>

        <ArcadeCard title="POINT SYSTEM">
          <p>🪙 1 XP = ₹1 saved</p>
          <p>🔥 7-day streak = bonus XP</p>
          <p>🏆 Levels unlock rewards</p>
        </ArcadeCard>
      </div>

      <p className="mt-16 text-center text-xs opacity-70">
        GAME OVER? NEVER. SAVE & PLAY AGAIN.
      </p>
    </main>
  );
}
