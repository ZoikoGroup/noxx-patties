import Image from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

const columns = [
  {
    heading: "Explore Our Menu",
    links: [
      { label: "Signature Patties", href: "/menu" },
      { label: "Heritage & Premium", href: "/menu" },
      { label: "Plant-Based", href: "/menu" },
      { label: "Mini & Sweet Patties", href: "/menu" },
      { label: "Nutrition & Allergens", href: "/help" },
    ],
  },
  {
    heading: "Order & Shop",
    links: [
      { label: "Order Now", href: "/shop" },
      { label: "Delivery & Pickup", href: "/shop" },
      { label: "Build Your Box", href: "/shop#build-your-box" },
      { label: "Frozen Patties", href: "/products" },
      { label: "Offers", href: "/bundles" },
    ],
  },
  {
    heading: "Locations & Catering",
    links: [
      { label: "Find a Location", href: "/locations" },
      { label: "Where to Buy", href: "/locations" },
      { label: "Corporate Catering", href: "/catering" },
      { label: "Private Events", href: "/catering" },
      { label: "Bulk Orders", href: "/catering" },
    ],
  },
  {
    heading: "For Business",
    links: [
      { label: "Franchise", href: "/franchise" },
      { label: "Retail Partnerships", href: "/retail" },
      { label: "Wholesale", href: "/wholesale" },
      { label: "Foodservice", href: "/wholesale" },
      { label: "Partner Portal", href: "/partner-portal" },
    ],
  },
  {
    heading: "Our Company",
    links: [
      { label: "Our Story", href: "/about" },
      { label: "Food Philosophy", href: "/about" },
      { label: "Quality & Safety", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "News & Media", href: "/press" },
    ],
  },
  {
    heading: "Help & Support",
    links: [
      { label: "Contact Us", href: "/help" },
      { label: "FAQs", href: "/help" },
      { label: "Track Order", href: "/help" },
      { label: "Returns & Refunds", href: "/help" },
      { label: "Accessibility", href: "/help" },
    ],
  },
];

const offices = [
  {
    name: "Global Headquarters",
    lines: ["1401 21st Street, Suite R", "Sacramento, CA 95811", "United States"],
  },
  {
    name: "European Headquarters",
    lines: [
      "167–169 Great Portland Street",
      "5th Floor, London W1W 5PF",
      "United Kingdom",
    ],
  },
  {
    name: "Pan-African Headquarters",
    lines: [
      "9th Floor, 5th Street",
      "Sandhurst, Sandton",
      "Johannesburg, Gauteng 2196",
      "South Africa",
    ],
  },
  {
    name: "Pan-Asian Headquarters",
    lines: [
      "17, 2nd Floor, 7th Main Road",
      "II Stage, Hoysala Nagar, Indiranagar",
      "Bengaluru North, Bengaluru",
      "Karnataka 560038, India",
    ],
  },
];

// viewBox is cropped to each glyph; width and height are the sizes in the design.
// TODO: replace the "#" placeholders with the official profile URLs.
const socials = [
  {
    name: "Facebook",
    href: "#",
    viewBox: "0 0 24 24",
    width: 40,
    height: 40,
    path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
  },
  {
    name: "Instagram",
    href: "#",
    viewBox: "0 0 24 24",
    width: 40,
    height: 40,
    path: null,
  },
  {
    name: "TikTok",
    href: "#",
    viewBox: "1.5 0 21 24",
    width: 32,
    height: 37,
    path: "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z",
  },
  {
    name: "YouTube",
    href: "#",
    viewBox: "0 3.5 24 17",
    width: 47,
    height: 33,
    path: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  },
  {
    name: "X",
    href: "#",
    viewBox: "0.4 1.1 23.6 21.8",
    width: 37,
    height: 34,
    path: "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z",
  },
  {
    name: "LinkedIn",
    href: "#",
    viewBox: "0 0 24 24",
    width: 40,
    height: 40,
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  },
];

const legalLinks = [
  { label: "Terms of Use", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Cookie Policy", href: "/cookies" },
  { label: "Cookie Settings", href: "/cookies" },
  { label: "Accessibility", href: "/help" },
];

// On desktop every size is a multiple of --u, one pixel of the 1536px design,
// so the footer keeps the design's proportions on narrower screens.
export default function Footer() {
  return (
    <footer className="w-full bg-[#1F1F1E] font-[family-name:var(--font-gabarito)] text-white [--u:min(1px,calc(100vw/1536))]">
      <div className="mx-auto max-w-[1536px] px-5 pb-8 pt-10 sm:px-8 xl:px-0 xl:pb-[calc(26*var(--u))] xl:pt-[calc(40*var(--u))]">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 xl:grid-cols-[calc(277*var(--u))_calc(220*var(--u))_calc(281*var(--u))_calc(234*var(--u))_calc(240*var(--u))_1fr] xl:gap-0 xl:pl-[calc(51*var(--u))]">
          {columns.map((column) => (
            <div key={column.heading}>
              <h2 className="text-xl font-semibold text-[#FDB013] xl:text-[length:calc(24.8*var(--u))] xl:leading-[calc(30*var(--u))]">
                {column.heading}
              </h2>
              <ul className="mt-3.5 flex flex-col gap-2 xl:mt-[calc(14*var(--u))] xl:gap-[calc(7.7*var(--u))] xl:pl-[calc(2*var(--u))]">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-base leading-[31px] xl:block hover:text-[#FDB013] xl:text-[length:calc(22*var(--u))] xl:leading-[calc(31*var(--u))] xl:tracking-[-0.01em]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-11 flex items-center gap-6 xl:mt-[calc(40*var(--u))] xl:gap-[calc(25*var(--u))] xl:px-[calc(35*var(--u))]">
          <span className="hidden h-px flex-1 bg-white/80 md:block" />
          <h2 className="text-xl font-semibold uppercase tracking-[0.035em] text-[#FDB013] xl:text-[length:calc(24*var(--u))] xl:leading-[calc(32*var(--u))]">
            Global Headquarters &amp; Regional Offices
          </h2>
          <span className="hidden h-px flex-1 bg-white/80 md:block" />
        </div>

        <div className="mt-6 grid gap-8 sm:grid-cols-2 xl:mt-[calc(21*var(--u))] xl:grid-cols-[calc(355*var(--u))_calc(370*var(--u))_calc(372*var(--u))_1fr] xl:gap-0 xl:pl-[calc(57*var(--u))]">
          {offices.map((office) => (
            <div key={office.name}>
              <h3 className="text-xl font-semibold text-[#FDB013] xl:text-[length:calc(25.2*var(--u))] xl:leading-[calc(30*var(--u))]">
                {office.name}
              </h3>
              <address className="mt-2 text-base not-italic leading-[30px] xl:mt-[calc(8*var(--u))] xl:pl-[calc(2*var(--u))] xl:text-[length:calc(21*var(--u))] xl:leading-[calc(30*var(--u))] xl:tracking-[-0.006em]">
                {office.lines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-[#FFFAF0] text-[#141412]">
        <div className="mx-auto flex max-w-[1536px] flex-col items-center gap-7 px-5 py-7 sm:px-8 xl:grid xl:h-[calc(139*var(--u))] xl:grid-cols-[calc(314*var(--u))_calc(417*var(--u))_calc(467*var(--u))_1fr] xl:gap-0 xl:p-0">
          <Link href="/" className="shrink-0 xl:pl-[calc(41*var(--u))]">
            <Image
              src="/header/logo.svg"
              alt="Noxx Patties"
              width={225}
              height={90}
              className="h-auto w-[180px] xl:w-[calc(234*var(--u))]"
            />
          </Link>
          <p className="text-xl font-semibold xl:flex xl:h-[calc(66*var(--u))] xl:items-center xl:border-l xl:border-[#141412] xl:pl-[calc(37*var(--u))] xl:text-[length:calc(24*var(--u))] xl:tracking-[-0.015em]">
            Bold Flavors. Global Scale.
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-6 xl:h-[calc(66*var(--u))] xl:flex-nowrap xl:justify-between xl:gap-0 xl:border-l xl:border-[#141412] xl:pl-[calc(38*var(--u))] xl:pr-[calc(38*var(--u))]">
            {socials.map((social) => (
              <li key={social.name}>
                <a
                  href={social.href}
                  aria-label={social.name}
                  className="block transition-colors hover:text-[#E00A15]"
                >
                  <svg
                    viewBox={social.viewBox}
                    fill="currentColor"
                    style={{
                      width: `calc(${social.width} * var(--icon))`,
                      height: `calc(${social.height} * var(--icon))`,
                    }}
                    className="[--icon:0.8px] xl:[--icon:var(--u)]"
                    aria-hidden
                  >
                    {social.path ? (
                      <path d={social.path} />
                    ) : (
                      <>
                        <rect
                          x="1.25"
                          y="1.25"
                          width="21.5"
                          height="21.5"
                          rx="5.5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                        />
                        <circle
                          cx="12"
                          cy="12"
                          r="5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                        />
                        <circle cx="18.2" cy="5.8" r="1.5" />
                      </>
                    )}
                  </svg>
                </a>
              </li>
            ))}
          </ul>
          <Link
            href="/locations"
            className="flex shrink-0 items-center gap-3 text-xl font-semibold hover:text-[#E00A15] xl:h-[calc(66*var(--u))] xl:gap-0 xl:border-l xl:border-[#141412] xl:pl-[calc(39*var(--u))] xl:text-[length:calc(24*var(--u))] xl:tracking-[-0.015em]"
          >
            <svg
              viewBox="0 0 42 42"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="size-9 shrink-0 xl:mr-[calc(20*var(--u))] xl:size-[calc(42*var(--u))]"
              aria-hidden
            >
              <circle cx="21" cy="21" r="20" />
              <ellipse cx="21" cy="21" rx="9.5" ry="20" />
              <path d="M21 1v40M1 21h40M4.5 10.5q16.5 5 33 0M4.5 31.5q16.5-5 33 0" />
            </svg>
            Select Market
            <ChevronDown
              strokeWidth={2.2}
              className="size-7 shrink-0 xl:ml-[calc(5*var(--u))] xl:size-[calc(36*var(--u))]"
              aria-hidden
            />
          </Link>
        </div>
      </div>

      <div className="px-5 pb-10 pt-5 text-center text-base xl:px-0 xl:pb-[calc(36*var(--u))] xl:pt-[calc(20*var(--u))] xl:text-[length:calc(19*var(--u))] xl:leading-[calc(30*var(--u))] xl:tracking-[-0.004em]">
        <div className="flex flex-col items-center justify-center gap-3 xl:flex-row xl:gap-[calc(33*var(--u))]">
          <p>© 2027 Noxx Patties. All rights reserved.</p>
          <ul className="flex flex-wrap justify-center gap-y-2">
            {legalLinks.map((link) => (
              <li
                key={link.label}
                className="border-l border-white/80 px-3 first:border-l-0 xl:px-[calc(24.5*var(--u))] xl:leading-[calc(27*var(--u))] xl:first:border-l xl:first:pl-[calc(33*var(--u))] xl:last:pr-0"
              >
                <Link href={link.href} className="hover:text-[#FDB013]">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-3 xl:mt-[calc(10*var(--u))] xl:text-[length:calc(19.3*var(--u))] xl:text-white/90">
          Noxx Patties is a trading name of Zoiko Foods Corp.
        </p>
      </div>
    </footer>
  );
}
