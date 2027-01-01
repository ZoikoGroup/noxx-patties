import Image from "next/image";
import Link from "next/link";

export default function FindLocation() {
  return (
    <section className="w-full bg-white py-14 text-[#0E0D0B] lg:py-[98px]">
      <div className="mx-auto grid max-w-[1536px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:px-[68px]">
        <div className="max-w-[654px]">
          <h2 className="max-w-[520px] text-[clamp(36px,9vw,64px)] font-black uppercase leading-[1.02] tracking-[-0.005em]">
            Find your next Noxx Patties experience.
          </h2>
          <p className="mt-5 text-lg lg:text-xl">
            Explore available restaurants, pickup points and retail stockists in
            your area.
          </p>

          <form action="/locations" className="mt-7">
            <label htmlFor="home-location" className="text-lg lg:text-xl">
              ZIP code or city
            </label>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <input
                id="home-location"
                name="q"
                type="text"
                autoComplete="postal-code"
                className="h-14 w-full min-w-0 rounded-[10px] border-2 border-[#0E0D0B] bg-white px-4 text-lg sm:flex-1"
              />
              <button
                type="submit"
                className="h-14 shrink-0 rounded-[10px] bg-[#E00A15] px-[30px] text-lg font-medium text-white transition-colors hover:bg-[#B90811]"
              >
                Find a Location
              </button>
            </div>
          </form>

          <Link
            href="/retail"
            className="mt-12 inline-block border-b-2 border-current text-lg leading-tight hover:text-[#E00A15] lg:text-xl"
          >
            Where to buy in stores
          </Link>
        </div>

        {/* The yellow pin reuses the photo's own pin outline as its mask. */}
        <div className="relative mx-auto aspect-[492/600] w-full max-w-[492px]">
          <div className="absolute inset-0 bg-[#FDC500] [mask-image:url(/home/location-pin.webp)] [mask-repeat:no-repeat] [mask-size:100%_100%]" />
          <Image
            src="/home/location-pin.webp"
            alt="Golden patties on parchment, framed in a map pin"
            width={452}
            height={552}
            className="absolute left-[4.07%] top-[6.67%] h-auto w-[91.87%]"
          />
        </div>
      </div>
    </section>
  );
}
