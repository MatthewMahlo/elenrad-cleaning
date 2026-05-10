import Image from "next/image";
import HeroButtons from "./HeroButtons";
import TrustBadges from "./TrustBadges";
import Stats from "./Stats";

export default function HeroContent() {
  return (
    <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
      {/* Left */}
      <div>
        <p className="mb-4 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm">
          Professional Residential & Commercial Cleaning
        </p>

        <h1 className="max-w-3xl text-5xl font-extrabold leading-tight text-white md:text-6xl lg:text-7xl">
          Reliable Cleaning Services For Modern Spaces
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-blue-100 md:text-xl">
          We help homes and businesses stay spotless with trusted,
          affordable, and professional cleaning solutions.
        </p>

        <HeroButtons />

        <TrustBadges />

        <Stats />
      </div>

      {/* Right */}
      <div className="hidden lg:flex justify-center">
        <div className="rounded-4xl border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur-md">
          <Image
            src="https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?q=80&w=1974&auto=format&fit=crop"
            alt="Cleaning Service"
            className="h-125 w-105 rounded-3xl object-cover"
            width={420}
            height={500}
          />
          
        </div>
      </div>
    </div>
  );
}