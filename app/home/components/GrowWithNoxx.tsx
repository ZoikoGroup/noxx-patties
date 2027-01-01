import Link from "next/link";

const channels = [
  {
    title: "Retail",
    text: "Explore packaged patty ranges, merchandising support and retail partnership opportunities.",
    cta: "Become a Retail Partner",
    href: "/retail",
  },
  {
    title: "Wholesale",
    text: "Discover distribution and volume purchasing opportunities for eligible markets.",
    cta: "Wholesale Inquiries",
    href: "/wholesale",
  },
  {
    title: "Foodservice",
    text: "Explore supply solutions for hospitality and institutional purchasing.",
    cta: "Explore Foodservice",
    href: "/wholesale",
  },
  {
    title: "Franchise",
    text: "Learn about the Noxx Patties franchise concept and application process where available.",
    cta: "Explore Franchise Opportunities",
    href: "/franchise",
  },
];

export default function GrowWithNoxx() {
  return (
    <section className="w-full bg-white py-14 text-[#0E0D0B] lg:py-[98px]">
      <div className="mx-auto max-w-[1536px] px-5 sm:px-8 lg:px-[68px]">
        <h2 className="text-[clamp(36px,9vw,64px)] font-black uppercase leading-[1.02] tracking-[-0.005em]">
          Grow with Noxx Patties.
        </h2>
        <p className="mt-4 max-w-[700px] text-lg leading-[29px] lg:text-xl lg:leading-[29px]">
          Connect with the Noxx Patties food ecosystem through approved retail,
          wholesale, foodservice and franchise opportunities.
        </p>

        <ul className="mt-11 border-t border-[#DDD6CD]">
          {channels.map((channel) => (
            <li
              key={channel.title}
              className="grid items-center gap-4 border-b border-[#DDD6CD] py-8 lg:min-h-[119px] lg:grid-cols-[28%_1fr_340px] lg:gap-10 lg:py-5"
            >
              <h3 className="text-4xl font-black lg:text-5xl">
                {channel.title}
              </h3>
              <p className="text-lg leading-[27px] text-[#57524B]">
                {channel.text}
              </p>
              <Link
                href={channel.href}
                className="flex h-[52px] items-center justify-center rounded-[10px] border-2 border-[#0E0D0B] px-4 text-lg font-medium transition-colors hover:bg-[#0E0D0B] hover:text-white"
              >
                {channel.cta}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
