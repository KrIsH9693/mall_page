"use client";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-black/30 border-b border-borderGlow">

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <h1 className="text-xl font-semibold">
          <span className="text-white">LUXE</span>{" "}
          <span className="text-gold">MALL</span>
        </h1>

        {/* Nav Links */}
        <nav className="hidden md:flex gap-8 text-sm text-gray-300">

          <a href="#home" className="hover:text-gold">Home</a>
          <a href="#overview" className="hover:text-gold">Overview</a>
          <a href="#retail" className="hover:text-gold">Retail</a>
          <a href="#luxury" className="hover:text-gold">Luxury</a>
          <a href="#dining" className="hover:text-gold">Dining</a>
          <a href="#entertainment" className="hover:text-gold">Entertainment</a>
          <a href="#events" className="hover:text-gold">Events</a>

        </nav>

      </div>
    </header>
  );
}