import Navbar from "../layout/Navbar";
import HeroContent from "./HeroContent";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=2070&auto=format&fit=crop')",
        }}
      >
        <div className="absolute inset-0 bg-liner-to-r from-blue-900/85 to-blue-700/70" />
      </div>

      <Navbar />

      <div className="relative z-10 flex min-h-screen items-center px-6 pt-32">
        <div className="mx-auto max-w-7xl">
          <HeroContent />
        </div>
      </div>
    </section>
  );
}