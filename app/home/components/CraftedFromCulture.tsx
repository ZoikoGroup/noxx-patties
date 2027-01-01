import Image from "next/image";
import Link from "next/link";

export default function CraftedFromCulture() {
  return (
    <section className="grid w-full bg-[#20201E] text-white lg:grid-cols-2">
      <div className="relative min-h-[320px] sm:min-h-[460px] lg:min-h-[749px]">
        <Image
          src="/home/crafted-from-culture.webp"
          alt="Whole baked patties with crimped golden edges on parchment"
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>

      <div className="flex max-w-[768px] flex-col justify-center px-5 py-14 sm:px-8 lg:py-[98px] lg:pl-[84px] lg:pr-[68px]">
        <h2 className="text-[clamp(36px,9vw,64px)] font-black uppercase leading-[1.02] tracking-[-0.005em]">
          Crafted from culture.
        </h2>
        <p className="mt-5 text-lg leading-[29px] lg:text-xl lg:leading-[29px]">
          Rooted in Caribbean-inspired flavors and a passion for the golden
          pastry patty, Noxx Patties celebrates tradition while exploring new
          fillings and formats.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-5">
          <Link
            href="/about"
            className="flex h-[52px] items-center rounded-[10px] bg-[#E00A15] px-[31px] text-xl font-medium transition-colors hover:bg-[#B90811]"
          >
            Our Story
          </Link>
          <Link
            href="/about"
            className="border-b-2 border-current leading-tight hover:text-[#FDC500]"
          >
            Quality &amp; safety
          </Link>
        </div>

        <div className="mt-11 border-t border-white/15 pt-8">
          <h3 className="text-[26px] font-extrabold leading-[1.13] text-[#FDC500] lg:text-[32px]">
            Crafted from culture. Driven by flavor. Scaled by intelligent
            systems.
          </h3>
          <p className="mt-3 text-[17px] leading-[25.5px] text-[#DAD5CB] lg:text-lg lg:leading-[25.5px]">
            Noxx Patties is designed to connect a culturally rooted product
            range with restaurant, take-home and commercial channels. Technology
            supports how the business learns, plans and delivers.
          </p>
        </div>
      </div>
    </section>
  );
}
