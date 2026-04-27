export default function GoldButton({
  text,
}: {
  text: string;
}) {
  return (
    <button className="px-6 py-3 border border-gold text-gold hover:bg-gold hover:text-black transition-all duration-300 rounded-full">
      {text}
    </button>
  );
}