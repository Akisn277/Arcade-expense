import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function Dashboard() {
  const cookieStore = await cookies();
  const user = cookieStore.get("user");

  if (!user) {
    redirect("/login");
  }

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-2xl mb-6">🎮 DASHBOARD</h1>

      <p className="mb-6">Welcome, {user.value}</p>

      <form action="/api/logout" method="POST">
        <button className="bg-arcadeRed px-4 py-2">
          LOGOUT
        </button>
      </form>
    </main>
  );
}

