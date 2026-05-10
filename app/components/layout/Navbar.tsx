export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg">
            ✦
          </div>

          <h1 className="text-lg font-bold text-slate-900 md:text-2xl">
            Elenrad Facilities
          </h1>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-10 md:flex">
          <a href="#" className="font-medium text-blue-600">
            Home
          </a>

          <a href="#" className="font-medium text-slate-700 hover:text-blue-600">
            Services
          </a>

          <a href="#" className="font-medium text-slate-700 hover:text-blue-600">
            About
          </a>

          <a href="#" className="font-medium text-slate-700 hover:text-blue-600">
            Contact
          </a>
        </nav>

        {/* CTA */}
        <button className="hidden rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 md:block">
          Get a Quote
        </button>

        {/* Mobile Menu */}
        <button className="text-3xl text-slate-800 md:hidden">
          ☰
        </button>
      </div>
    </header>
  );
}