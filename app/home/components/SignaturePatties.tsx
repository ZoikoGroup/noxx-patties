import Image from "next/image";
import Link from "next/link";

const patties = [
  {
    name: "Noxx Signature Beef Patty",
    text: "Seasoned ground beef in golden, flaky pastry.",
    image: "/home/signature-beef.webp",
  },
  {
    name: "Jerk Chicken Patty",
    text: "Chicken with jerk seasoning and peppers.",
    image: "/home/signature-jerk-chicken.webp",
  },
  {
    name: "Oxtail Slow-Braised Patty",
    text: "Rich, slow-braised oxtail filling.",
    image: "/home/signature-oxtail.webp",
  },
  {
    name: "Ital Vegetable Patty",
    text: "A vegetable filling in the Ital tradition.",
    image: "/home/signature-ital-vegetable.webp",
  },
  {
    name: "Ackee & Saltfish Patty",
    text: "Ackee and saltfish, folded into pastry.",
    image: "/home/signature-ackee-saltfish.webp",
  },
  {
    name: "Coconut Cream Patty",
    text: "A sweet patty with a coconut cream center.",
    image: "/home/signature-coconut-cream.webp",
  },
];

const linkClass =
  "border-b-2 border-current text-lg leading-tight hover:text-[#E00A15]";

export default function SignaturePatties() {
  return (
    <section className="w-full bg-[#FDF8F3] py-14 text-[#0E0D0B] lg:py-[98px]">
      <div className="mx-auto max-w-[1536px] px-5 sm:px-8 lg:px-[68px]">
        <h2 className="text-[clamp(36px,9vw,64px)] font-black uppercase leading-[1.02] tracking-[-0.005em]">
          Meet our signature patties.
        </h2>
        <p className="mt-4 text-lg lg:text-2xl">
          Discover the fillings that make Noxx Patties distinctive.
        </p>

        <ul className="mt-10 grid gap-x-[31px] gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-[58px]">
          {patties.map((patty) => (
            <li key={patty.name}>
              <Image
                src={patty.image}
                alt={`${patty.name}, cut open to show the filling`}
                width={447}
                height={297}
                className="h-auto w-full rounded-[10px]"
              />
              <h3 className="mt-5 text-2xl font-semibold leading-7">
                {patty.name}
              </h3>
              <p className="mt-1.5 text-[17px] leading-6 text-[#57524B]">
                {patty.text}
              </p>
              <div className="mt-4 flex gap-7">
                <Link
                  href="/product"
                  aria-label={`View item: ${patty.name}`}
                  className={linkClass}
                >
                  View item
                </Link>
                <Link
                  href="/help"
                  aria-label={`Allergens: ${patty.name}`}
                  className={`${linkClass} font-medium`}
                >
                  Allergens
                </Link>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#DDD6CD] pt-8 text-lg">
          <p>Prices and availability depend on where you are.</p>
          <Link href="/locations" className={`${linkClass} font-semibold`}>
            Set your location
          </Link>
        </div>
      </div>
    </section>
  );
}
