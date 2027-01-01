import Link from "next/link";
import { FileText, MessageSquareText, ShieldCheck, Sprout } from "lucide-react";

const topics = [
  {
    title: "Nutrition",
    text: "Look up nutrition details for each item.",
    href: "/menu",
    icon: FileText,
  },
  {
    title: "Allergens",
    text: "Check ingredients and allergens before you order.",
    href: "/help",
    icon: Sprout,
  },
  {
    title: "Quality & Safety",
    text: "Read how we approach sourcing and food safety.",
    href: "/about",
    icon: ShieldCheck,
  },
  {
    title: "Food Safety Concern",
    text: "Something not right? Tell our support team.",
    href: "/help",
    icon: MessageSquareText,
  },
];

export default function FoodToKnow() {
  return (
    <section className="w-full bg-white py-14 text-[#0E0D0B] lg:py-[98px]">
      <div className="mx-auto max-w-[1536px] px-5 sm:px-8 lg:px-[68px]">
        <h2 className="text-[clamp(36px,9vw,64px)] font-black uppercase leading-[1.02] tracking-[-0.005em]">
          Food you can get to know.
        </h2>
        <ul className="mt-11 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {topics.map(({ title, text, href, icon: Icon }) => (
            <li
              key={title}
              className="lg:border-l lg:border-[#DDD6CD] lg:px-[34px] lg:first:border-l-0 lg:first:pl-0"
            >
              <Link href={href} className="group block">
                <Icon size={56} strokeWidth={1.1} aria-hidden />
                <h3 className="mt-6 text-2xl font-medium leading-8 group-hover:text-[#E00A15]">
                  {title}
                </h3>
                <p className="mt-1.5 text-lg leading-[25.5px] text-[#57524B]">
                  {text}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
