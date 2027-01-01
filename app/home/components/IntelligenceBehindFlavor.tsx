import Image from "next/image";
import Link from "next/link";

const engines = [
  {
    title: "Taste Prediction Engine",
    text: "Helps people find flavors they are likely to enjoy, with optional recommendations. You stay in control of what you see and choose.",
    image: "/home/taste-prediction.webp",
    alt: "Two hands pulling a beef patty apart",
  },
  {
    title: "SKU Demand Intelligence",
    text: "Demand insights designed to inform product planning and the decisions our partners make.",
    image: "/home/patty-pattern.webp",
    alt: "Rows of whole and cut golden patties",
  },
  {
    title: "Cultural Authenticity Engine",
    text: "Recipes and market adaptations governed by culinary standards, human review and regional context.",
    image: "/home/cultural-authenticity.webp",
    alt: "Close-up of flaky pastry layers over a beef filling",
  },
];

export default function IntelligenceBehindFlavor() {
  return (
    <section className="w-full bg-[#20201E] py-14 text-white lg:py-[98px]">
      <div className="mx-auto max-w-[1536px] px-5 sm:px-8 lg:px-[68px]">
        <h2 className="text-[clamp(36px,9vw,64px)] font-black uppercase leading-[1.02] tracking-[-0.005em]">
          Intelligence behind the flavor.
        </h2>
        <p className="mt-4 max-w-[710px] text-lg leading-[29px] lg:text-xl lg:leading-[29px]">
          Food is at the center of Noxx Patties. Our long-term strategy brings
          together culinary craft, demand insight and distribution systems to
          support sustainable growth across markets.
        </p>

        <ul className="mt-11 grid gap-10 md:grid-cols-3 md:gap-6 xl:gap-[46px]">
          {engines.map((engine) => (
            <li key={engine.title}>
              <div className="relative aspect-[3/2] overflow-hidden rounded-[10px]">
                <Image
                  src={engine.image}
                  alt={engine.alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover"
                />
              </div>
              <h3 className="mt-6 text-2xl font-semibold leading-7 text-[#FDC500]">
                {engine.title}
              </h3>
              <p className="mt-2.5 text-[17px] leading-[25.5px] text-[#DAD5CB]">
                {engine.text}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-9 flex flex-col gap-6 border-t border-white/15 pt-[26px] lg:flex-row lg:items-center lg:justify-between">
          <p className="text-base text-[#DAD5CB]">
            These describe where we are heading. Some capabilities are planned
            and not yet in operation.
          </p>
          <div className="flex shrink-0 items-center gap-5 whitespace-nowrap">
            <Link
              href="/about"
              className="flex h-[52px] items-center rounded-[10px] border-2 border-white px-7 text-[17px] font-medium transition-colors hover:bg-white hover:text-[#0E0D0B]"
            >
              Learn About Noxx
            </Link>
            <Link
              href="/platform"
              className="border-b-2 border-current text-[17px] leading-tight hover:text-[#FDC500]"
            >
              For business
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
