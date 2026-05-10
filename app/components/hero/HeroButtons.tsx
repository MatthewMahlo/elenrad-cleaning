export default function HeroButtons() {
  return (
    <div className="mt-10 flex flex-col gap-4 sm:flex-row">
      <button className="rounded-2xl bg-white px-8 py-4 text-lg font-semibold text-blue-700 shadow-xl transition hover:scale-105">
        Request Free Quote
      </button>

      <button className="rounded-2xl border border-white/30 bg-white/10 px-8 py-4 text-lg font-semibold text-white backdrop-blur-sm transition hover:bg-white/20">
        Our Services
      </button>
    </div>
  );
}