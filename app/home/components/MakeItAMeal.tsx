import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";

const plus = (
  <Plus
    strokeWidth={5}
    className="mt-[12%] size-6 shrink-0 text-[#FDC500] sm:mt-[74px] sm:size-11"
    aria-hidden
  />
);

export default function MakeItAMeal() {
  return (
    <section className="w-full bg-white py-10 lg:py-[76px]">
      <div className="mx-auto max-w-[1536px] px-5 sm:px-8 lg:px-[68px]">
        <div className="flex flex-col gap-12 rounded-2xl bg-[#E00A15] px-6 py-12 text-white sm:px-10 xl:flex-row xl:items-center xl:justify-between xl:px-[68px] xl:py-[67px]">
          <div className="max-w-[470px] shrink-0">
            <h2 className="text-[clamp(36px,9vw,64px)] font-black uppercase leading-[1.02] tracking-[-0.005em]">
              Make it
              <br />a meal.
            </h2>
            <p className="mt-5 text-lg leading-[29px] lg:text-xl lg:leading-[29px]">
              Pair your favorite patty with approved sides and a drink, or
              discover current offers.
            </p>
            <div className="mt-7 flex flex-wrap gap-5">
              <Link
                href="/menu#meal-builder"
                className="flex h-[52px] items-center rounded-[10px] bg-white px-[31px] text-lg text-[#0E0D0B] transition-colors hover:bg-[#FDF8F3]"
              >
                Explore Meal Deals
              </Link>
              <Link
                href="/bundles"
                className="flex h-[52px] items-center rounded-[10px] border-2 border-white px-7 text-lg transition-colors hover:bg-white hover:text-[#E00A15]"
              >
                View Offers
              </Link>
            </div>
          </div>

          <div className="flex w-full max-w-[740px] items-start justify-between gap-2 text-center text-sm sm:text-xl">
            <div className="w-[38%]">
              <div className="flex aspect-[3/2] items-center sm:aspect-auto sm:h-[190px]">
                <Image
                  src="/home/patty-beef.webp"
                  alt=""
                  width={274}
                  height={155}
                  className="h-auto w-full"
                />
              </div>
              <p className="mt-4 sm:mt-9">Your patty</p>
            </div>
            {plus}
            <div className="w-[17%]">
              <div className="flex aspect-[2/3] min-h-0 items-center justify-center sm:aspect-auto sm:h-[190px]">
                <svg
                  viewBox="0 0 118 172"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinejoin="round"
                  className="h-full w-full max-w-[118px]"
                  aria-hidden
                >
                  <path d="M11 71 3 21l17-5 9 52M35 69 31 3h18l5 66M60 68 67 8l17 3-10 58M84 70l16-47 16 6-17 43" />
                  <path d="M4 73h107L98 169H19Z" />
                  <path d="M4 73c9 12 24 12 33 2 9 11 29 11 39 0 9 10 26 10 35-2" />
                </svg>
              </div>
              <p className="mt-4 sm:mt-9">A side</p>
            </div>
            {plus}
            <div className="w-[17%]">
              <div className="flex aspect-[2/3] min-h-0 items-center justify-center sm:aspect-auto sm:h-[190px]">
                <svg
                  viewBox="0 0 102 186"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  className="h-full w-full max-w-[102px]"
                  aria-hidden
                >
                  <path d="M3 45h96v17H3ZM54 44l8-35 26-6M9 63l13 120h58L93 63M15 101h73M19 143h65" />
                  <circle cx="51" cy="122" r="9" />
                </svg>
              </div>
              <p className="mt-4 sm:mt-9">A drink</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
