import Image from "next/image";
import Link from "next/link";

const flavors = [
  {
    title: "Signature & Heritage",
    text: "Spiced beef and chicken classics",
    image: "/home/flavor-signature-heritage.webp",
    color: "bg-[#E00A15] text-white",
  },
  {
    title: "Cultural Signatures",
    text: "Ackee & saltfish and more",
    image: "/home/flavor-cultural-signatures.webp",
    color: "bg-[#FDB013] text-[#0E0D0B]",
  },
  {
    title: "Premium",
    text: "Slow-braised oxtail",
    image: "/home/flavor-premium.webp",
    color: "bg-[#20201E] text-white",
  },
  {
    title: "Plant-Based & Ital",
    text: "Vegetable-filled",
    image: "/home/flavor-plant-based-ital.webp",
    color: "bg-[#2B7727] text-white",
  },
  {
    title: "Mini Patty Bites",
    text: "Small pastries for sharing",
    image: "/home/flavor-mini-patty-bites.webp",
    height: 231,
    color: "bg-[#E00A15] text-white",
  },
  {
    title: "Sweet Patties",
    text: "Coconut cream",
    image: "/home/flavor-sweet-patties.webp",
    color: "bg-[#FDB013] text-[#0E0D0B]",
  },
];

export default function FindYourFlavor() {
  return (
    <section className="w-full bg-white py-14 lg:py-[98px]">
      <div className="mx-auto max-w-[1536px] px-5 sm:px-8 lg:px-[68px]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="text-[clamp(36px,9vw,64px)] font-black uppercase leading-[1.02] tracking-[-0.005em] text-[#0E0D0B]">
              Find your flavor.
            </h2>
            <p className="mt-4 text-lg text-[#0E0D0B] lg:text-2xl">
              From familiar favorites to bold new fillings, discover the Noxx
              Patties range.
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-5">
            <Link
              href="/menu"
              className="flex h-[53px] items-center rounded-[10px] bg-[#E00A15] px-8 text-lg font-medium text-white transition-colors hover:bg-[#B90811]"
            >
              View Full Menu
            </Link>
            <Link
              href="/products"
              className="border-b-2 border-current text-lg leading-tight text-[#0E0D0B] hover:text-[#E00A15]"
            >
              Shop all patties
            </Link>
          </div>
        </div>

        <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
          {flavors.map((flavor) => (
            <li key={flavor.title}>
              <Link
                href="/menu"
                className={`group flex h-full min-h-[340px] flex-col justify-between overflow-hidden rounded-[10px] xl:min-h-[385px] ${flavor.color}`}
              >
                <div className="px-4 pt-6 sm:px-5">
                  <h3 className="text-2xl font-semibold leading-none sm:text-[32px]">
                    {flavor.title}
                  </h3>
                  <p className="mt-2.5 text-base leading-[1.1] sm:text-xl sm:leading-[21px]">
                    {flavor.text}
                  </p>
                </div>
                <Image
                  src={flavor.image}
                  alt=""
                  width={220}
                  height={flavor.height ?? 172}
                  className="h-auto w-full origin-bottom transition-transform duration-300 group-hover:scale-105"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
