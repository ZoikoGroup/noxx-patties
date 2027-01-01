import Link from "next/link";
import { ConciergeBell, MapPin, Package, ShoppingBag } from "lucide-react";

const links = [
  { label: "Delivery & Pickup", href: "/shop", icon: ShoppingBag },
  { label: "Find a Location", href: "/locations", icon: MapPin },
  { label: "Shop Patty Boxes", href: "/bundles", icon: Package },
  { label: "Catering & Events", href: "/catering", icon: ConciergeBell },
];

export default function QuickLinks() {
  return (
    <nav aria-label="Quick links" className="w-full bg-[#FDF8F3]">
      <ul className="mx-auto grid max-w-[1536px] grid-cols-2 px-5 py-3 sm:px-8 lg:flex lg:justify-between lg:px-14 lg:py-[22px]">
        {links.map(({ label, href, icon: Icon }) => (
          <li
            key={label}
            className="lg:border-l lg:border-[#DDD6CD] lg:pl-12 lg:first:border-l-0 lg:first:pl-0"
          >
            <Link
              href={href}
              className="flex h-[52px] items-center gap-2.5 text-base font-medium text-[#0E0D0B] transition-colors hover:text-[#E00A15] sm:gap-5 sm:text-xl xl:text-2xl"
            >
              <Icon
                strokeWidth={1.4}
                className="size-7 shrink-0 lg:size-10"
                aria-hidden
              />
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
