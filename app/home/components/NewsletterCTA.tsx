import Image from "next/image";
import Link from "next/link";

export default function NewsletterCTA() {
  return (
    <section className="grid w-full bg-[#FDB013] text-[#0E0D0B] lg:grid-cols-2">
      <div className="flex flex-col justify-center px-5 py-12 sm:px-8 lg:min-h-[384px] lg:px-[50px]">
        <h2 className="text-[clamp(36px,9vw,66px)] font-bold uppercase leading-[1.02] lg:text-[clamp(40px,4.3vw,66px)]">
          Join the
          <br />
          flavor movement.
        </h2>
        <p className="mt-3 text-lg lg:text-2xl">
          New flavors, exclusive offers and news from Noxx Patties.
        </p>

        {/* TODO: connect to the newsletter provider; nothing is submitted yet. */}
        <div className="mt-6 flex max-w-[657px] flex-col gap-3.5 sm:flex-row">
          <input
            type="email"
            aria-label="Email address"
            autoComplete="email"
            placeholder="Your email address"
            className="h-[60px] w-full min-w-0 rounded-full bg-[#FFFDF6] px-6 text-lg placeholder:text-[#6B665E] sm:flex-1 xl:px-8 xl:text-2xl"
          />
          <button
            type="button"
            className="h-[62px] shrink-0 rounded-full bg-[#DD1119] px-7 text-lg text-white transition-colors hover:bg-[#B90811] xl:px-11 xl:text-2xl"
          >
            Join Now
          </button>
        </div>

        <p className="mt-3 text-base lg:text-xl">
          <Link href="/privacy" className="hover:underline">
            Privacy Policy
          </Link>{" "}
          • Unsubscribe anytime
        </p>
      </div>

      <div className="relative min-h-[260px] sm:min-h-[384px]">
        <Image
          src="/home/hands-pulling-patty.webp"
          alt="Two hands pulling apart a golden beef patty"
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
    </section>
  );
}
