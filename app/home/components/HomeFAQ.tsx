import Link from "next/link";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What is a Noxx Patty?",
    answer:
      "A Noxx Patty is a Caribbean-inspired filled pastry. Discover the available recipes and fillings in",
    link: { label: "our menu", href: "/menu" },
  },
  {
    question: "What flavors are available?",
    answer:
      "The range includes signature beef, jerk chicken, slow-braised oxtail, Ital vegetable, ackee and saltfish, and coconut cream. Availability depends on where you are. See",
    link: { label: "the full menu", href: "/menu" },
  },
  {
    question: "Can I order Noxx Patties for delivery or pickup?",
    answer:
      "Delivery and pickup options depend on your location. Check what is available in",
    link: { label: "the shop", href: "/shop" },
  },
  {
    question: "Where can I buy Noxx Patties?",
    answer:
      "Look for restaurants, pickup points and retail stockists in your area with",
    link: { label: "the location finder", href: "/locations" },
  },
  {
    question: "Can I buy patty boxes for home?",
    answer:
      "You can mix your own box of 6, 12 or 24 patties, or choose from",
    link: { label: "our curated boxes", href: "/bundles" },
  },
  {
    question: "Does Noxx offer plant-based patties?",
    answer:
      "Our Ital Vegetable Patty has a vegetable filling in the Ital tradition. Check the ingredients of each item before you order in",
    link: { label: "our menu", href: "/menu" },
  },
  {
    question: "Can I order for an event or business?",
    answer:
      "We cater for office lunches, parties, schools and bulk orders. Start with",
    link: { label: "Noxx catering", href: "/catering" },
  },
  {
    question: "Where do I find nutrition and allergens?",
    answer:
      "Check nutrition and allergen details before you order. If you have a question about an item, contact",
    link: { label: "the Help Center", href: "/help" },
  },
];

export default function HomeFAQ() {
  return (
    <section className="w-full bg-[#FDF8F3] py-14 text-[#0E0D0B] lg:py-[98px]">
      <div className="mx-auto grid max-w-[1536px] gap-10 px-5 sm:px-8 lg:grid-cols-[37%_63%] lg:gap-0 lg:px-[68px]">
        <div className="lg:pr-8">
          <h2 className="text-[clamp(36px,9vw,64px)] font-black uppercase leading-[1.02] tracking-[-0.005em] lg:text-[clamp(44px,4.16vw,64px)]">
            Frequently
            <br />
            asked
            <br />
            questions.
          </h2>
          <p className="mt-5 text-lg lg:text-xl">
            Need something else?{" "}
            <Link
              href="/help"
              className="border-b-2 border-current hover:text-[#E00A15]"
            >
              Visit the Help Center
            </Link>
            .
          </p>
        </div>

        <div className="border-t border-[#DDD6CD]">
          {faqs.map((faq, i) => (
            <details
              key={faq.question}
              name="home-faq"
              open={i === 0}
              className="group border-b border-[#DDD6CD]"
            >
              <summary className="flex min-h-[68px] cursor-pointer list-none items-center justify-between gap-4 py-3 text-lg font-medium lg:text-[22px] [&::-webkit-details-marker]:hidden">
                {faq.question}
                <ChevronDown
                  size={26}
                  className="shrink-0 text-[#E00A15] transition-transform group-open:rotate-180"
                  aria-hidden
                />
              </summary>
              <p className="max-w-[740px] pb-6 text-lg leading-[27px] text-[#3F3B36]">
                {faq.answer}{" "}
                <Link
                  href={faq.link.href}
                  className="font-bold underline decoration-2 underline-offset-4 hover:text-[#E00A15]"
                >
                  {faq.link.label}
                </Link>
                .
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
