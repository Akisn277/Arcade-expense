import "./globals.css";

export const metadata = {
  title: "Arcade Expense Tracker",
  description: "Gamified Expense Tracker",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-arcadeBg">
        {children}
      </body>
    </html>
  );
}
