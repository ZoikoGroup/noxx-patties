"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus } from "lucide-react";

const flavors = [
  { name: "Signature Beef", image: "/home/patty-beef.webp" },
  { name: "Jerk Chicken", image: "/home/patty-jerk-chicken.webp" },
  { name: "Oxtail", image: "/home/patty-oxtail.webp" },
  { name: "Ital Vegetable", image: "/home/patty-ital-vegetable.webp" },
  { name: "Ackee & Saltfish", image: "/home/patty-ackee-saltfish.webp" },
  { name: "Coconut Cream", image: "/home/patty-coconut-cream.webp" },
];

const sizes = [
  { count: 6, grid: "grid-cols-3" },
  { count: 12, grid: "grid-cols-4" },
  { count: 24, grid: "grid-cols-6" },
];

const linkClass =
  "border-b-2 border-current text-[17px] leading-tight hover:text-[#E00A15]";

export default function BuildYourBox() {
  const [size, setSize] = useState(sizes[0]);
  const [counts, setCounts] = useState([2, 1, 0, 1, 0, 0]);

  const chosen = counts.reduce((sum, count) => sum + count, 0);
  const remaining = size.count - chosen;
  const slots = counts.flatMap((count, i) =>
    Array.from({ length: count }, () => flavors[i]),
  );

  function changeCount(index: number, delta: number) {
    setCounts((current) =>
      current.map((count, i) => (i === index ? count + delta : count)),
    );
  }

  function changeSize(next: (typeof sizes)[number]) {
    setSize(next);
    // A smaller box keeps the first patties that still fit.
    setCounts((current) => {
      let space = next.count;
      return current.map((count) => {
        const kept = Math.min(count, space);
        space -= kept;
        return kept;
      });
    });
  }

  return (
    <section className="grid w-full bg-[#FDF8F3] text-[#0E0D0B] lg:grid-cols-2">
      <div className="flex items-center justify-center bg-[#20201E] px-5 py-14 sm:px-8 lg:px-[68px]">
        <div
          aria-hidden
          className={`grid w-full max-w-[633px] gap-2.5 rounded-2xl bg-[#B98A54] p-[18px] shadow-[0_24px_48px_rgba(0,0,0,0.45)] ${size.grid}`}
        >
          {Array.from({ length: size.count }, (_, i) => {
            const patty = slots[i];
            return (
              <div
                key={i}
                className={`flex aspect-[193/146] items-center justify-center rounded-md ${
                  patty
                    ? "bg-[#D9B384]"
                    : "bg-[#A67A45] shadow-[inset_0_2px_6px_rgba(0,0,0,0.25)]"
                }`}
              >
                {patty && (
                  <Image
                    src={patty.image}
                    alt=""
                    width={274}
                    height={155}
                    className="h-auto w-[95%] drop-shadow-[0_6px_6px_rgba(60,35,10,0.45)]"
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="w-full max-w-[768px] px-5 py-14 sm:px-8 lg:px-10 lg:py-[98px] xl:px-[68px]">
        <h2 className="text-[clamp(36px,9vw,64px)] font-black uppercase leading-[1.02] tracking-[-0.005em] lg:text-[clamp(40px,4.16vw,64px)]">
          Build your
          <br />
          own patty box.
        </h2>
        <p className="mt-5 max-w-[570px] text-lg leading-[29px] lg:text-xl lg:leading-[29px]">
          Mix your favorites or choose a curated box for sharing, stocking up or
          gifting.
        </p>

        <fieldset className="mt-7">
          <legend className="text-lg">Box size</legend>
          <div className="mt-2.5 flex gap-2.5">
            {sizes.map((option) => (
              <button
                key={option.count}
                type="button"
                aria-label={`Box of ${option.count}`}
                aria-pressed={option.count === size.count}
                onClick={() => changeSize(option)}
                className={`h-[50px] w-[76px] rounded-[10px] border-2 border-[#0E0D0B] text-lg font-medium transition-colors ${
                  option.count === size.count
                    ? "bg-[#0E0D0B] text-white"
                    : "hover:bg-[#0E0D0B]/10"
                }`}
              >
                {option.count}
              </button>
            ))}
          </div>
        </fieldset>

        <ul className="mt-5 grid border-t border-[#DDD6CD] sm:grid-cols-2 sm:gap-x-9 lg:grid-cols-1 xl:grid-cols-2">
          {flavors.map((flavor, i) => (
            <li
              key={flavor.name}
              className="flex min-h-[63px] items-center gap-3 border-b border-[#DDD6CD]"
            >
              <Image
                src={flavor.image}
                alt=""
                width={56}
                height={32}
                className="h-auto w-14 shrink-0"
              />
              <span className="flex-1 text-lg font-semibold leading-[21px]">
                {flavor.name}
              </span>
              <div className="flex shrink-0 items-center">
                <button
                  type="button"
                  aria-label={`Remove one ${flavor.name}`}
                  disabled={counts[i] === 0}
                  onClick={() => changeCount(i, -1)}
                  className="flex size-11 items-center justify-center disabled:opacity-30"
                >
                  <Minus size={16} strokeWidth={4} aria-hidden />
                </button>
                <span className="w-[22px] text-center text-base">
                  {counts[i]}
                </span>
                <button
                  type="button"
                  aria-label={`Add one ${flavor.name}`}
                  disabled={remaining === 0}
                  onClick={() => changeCount(i, 1)}
                  className="flex size-11 items-center justify-center disabled:opacity-30"
                >
                  <Plus size={16} strokeWidth={4} aria-hidden />
                </button>
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-lg" aria-live="polite">
          {chosen} of {size.count} chosen.{" "}
          {remaining > 0 ? `Add ${remaining} more.` : "Your box is full."}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-5">
          <Link
            href="/shop#build-your-box"
            className="flex h-[52px] items-center rounded-[10px] bg-[#E00A15] px-[31px] text-xl text-white transition-colors hover:bg-[#B90811]"
          >
            Build Your Box
          </Link>
          <Link href="/bundles" className={linkClass}>
            See curated boxes
          </Link>
          <Link href="/products" className={linkClass}>
            Shop all patties
          </Link>
        </div>
      </div>
    </section>
  );
}
