export default function GlowCard({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-darkCard border border-borderGlow rounded-2xl p-6 hover:border-gold transition-all duration-300">
      {children}
    </div>
  );
}