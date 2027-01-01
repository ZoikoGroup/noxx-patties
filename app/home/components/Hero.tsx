import Image from "next/image";
import Link from "next/link";
import { ChevronRight, MapPin } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-[#1C1815]">
      <div className="relative z-10 mx-auto flex max-w-[1536px] flex-col justify-center px-5 py-10 sm:px-8 lg:min-h-[588px] lg:px-[68px] lg:py-12">
        <p className="text-lg uppercase tracking-[0.02em] text-[#FDC500] lg:text-[26px] lg:leading-8">
          The Noxx Patties Experience
        </p>

        <h1 className="mt-3 text-[clamp(38px,10.5vw,76px)] font-black uppercase leading-[0.96] tracking-[0.015em] text-white">
          Bold Flavors.
          <br />
          <span className="text-[#FDC500]">Global Scale.</span>
        </h1>

        <p className="mt-3 max-w-[560px] text-lg leading-[1.3] tracking-[0.03em] text-white/90 lg:text-2xl lg:leading-[31px]">
          Golden, flaky Caribbean-inspired patties.
          <br className="hidden sm:block" /> Signature fillings, authentic
          flavors and exciting new creations.
        </p>

        <p className="mt-4 text-lg font-semibold tracking-[0.02em] text-white lg:text-2xl">
          Crafted from culture. Inspired by the world.
        </p>

        <div className="mt-6 flex flex-wrap gap-4 sm:gap-6">
          <Link
            href="/shop"
            className="flex h-[60px] min-w-[150px] flex-1 items-center justify-center rounded-[10px] bg-[#E00A15] text-xl font-medium tracking-[0.02em] text-white transition-colors hover:bg-[#B90811] sm:w-[230px] sm:flex-none lg:text-2xl"
          >
            Order Now
          </Link>
          <Link
            href="/menu"
            className="flex h-[60px] min-w-[150px] flex-1 items-center justify-center rounded-[10px] border-2 border-white text-xl font-medium tracking-[0.02em] text-white transition-colors hover:bg-white hover:text-[#0E0D0B] sm:w-[230px] sm:flex-none lg:text-2xl"
          >
            Explore Menu
          </Link>
        </div>

        <Link
          href="/locations"
          className="mt-7 flex w-fit items-center gap-3 text-xl font-semibold text-white hover:underline lg:text-2xl"
        >
          <MapPin size={32} strokeWidth={1.5} aria-hidden />
          Set your location
          <ChevronRight size={24} aria-hidden />
        </Link>
      </div>

      <div className="relative h-[260px] sm:h-[380px] lg:absolute lg:inset-0 lg:h-auto">
        <Image
          src="/home/hero.webp"
          alt="Golden baked patties on parchment, one cut open to show a seasoned beef filling"
          fill
          preload
          sizes="100vw"
          className="object-cover object-right lg:object-left"
        />
      </div>
    </section>
  );
}
