export default function ArcadeCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-4 border-arcadeRed bg-arcadeCard p-6 shadow-neon">
      <h2 className="text-arcadeYellow mb-4">{title}</h2>
      <div className="text-white text-sm leading-relaxed">
        {children}
      </div>
    </div>
  );
}
