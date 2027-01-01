import Image from "next/image";
import Link from "next/link";

const occasions = ["Corporate", "Events", "Schools & Institutions", "Bulk Orders"];

export default function CateringGathering() {
  return (
    <section className="w-full bg-[#FDF8F3] py-14 text-[#0E0D0B] lg:py-[98px]">
      <div className="mx-auto grid max-w-[1536px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-[76px] lg:px-[68px]">
        <div>
          <h2 className="text-[clamp(36px,9vw,64px)] font-black uppercase leading-[1.02] tracking-[-0.005em] lg:text-[clamp(40px,4.16vw,64px)]">
            Bring bold
            <br />
            flavors to your
            <br />
            next gathering.
          </h2>
          <p className="mt-5 text-lg leading-[29px] lg:text-xl lg:leading-[29px]">
            Explore patty catering for office lunches, parties, celebrations and
            other group occasions.
          </p>

          <ul className="mt-7 grid grid-cols-2 border-t border-[#DDD6CD]">
            {occasions.map((occasion) => (
              <li
                key={occasion}
                className="flex min-h-[78px] items-center border-b border-[#DDD6CD] pr-3 text-lg even:border-l even:pl-6 lg:text-2xl"
              >
                {occasion}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-5">
            <Link
              href="/catering"
              className="flex h-[52px] items-center rounded-[10px] bg-[#E00A15] px-[30px] text-lg font-medium text-white transition-colors hover:bg-[#B90811]"
            >
              Explore Catering
            </Link>
            <Link
              href="/catering"
              className="flex h-[52px] items-center rounded-[10px] border-2 border-[#0E0D0B] px-7 text-lg font-medium transition-colors hover:bg-[#0E0D0B] hover:text-white"
            >
              Request a Quote
            </Link>
          </div>
        </div>

        <Image
          src="/home/patty-pattern.webp"
          alt="Rows of whole and cut golden patties"
          width={663}
          height={539}
          className="h-auto w-full rounded-2xl"
        />
      </div>
    </section>
  );
}
