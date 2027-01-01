import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "./home/components/Hero";
import QuickLinks from "./home/components/QuickLinks";
import FindYourFlavor from "./home/components/FindYourFlavor";
import SignaturePatties from "./home/components/SignaturePatties";
import MakeItAMeal from "./home/components/MakeItAMeal";
import BuildYourBox from "./home/components/BuildYourBox";
import FindLocation from "./home/components/FindLocation";
import CraftedFromCulture from "./home/components/CraftedFromCulture";
import CateringGathering from "./home/components/CateringGathering";
import GrowWithNoxx from "./home/components/GrowWithNoxx";
import IntelligenceBehindFlavor from "./home/components/IntelligenceBehindFlavor";
import FoodToKnow from "./home/components/FoodToKnow";
import HomeFAQ from "./home/components/HomeFAQ";
import NewsletterCTA from "./home/components/NewsletterCTA";

export default function Home() {
  return (
    <>
      <Header />
      <div className="font-[family-name:var(--font-gabarito)]">
        <main>
          <Hero />
          <QuickLinks />
          <FindYourFlavor />
          <SignaturePatties />
          <MakeItAMeal />
          <BuildYourBox />
          <FindLocation />
          <CraftedFromCulture />
          <CateringGathering />
          <GrowWithNoxx />
          <IntelligenceBehindFlavor />
          <FoodToKnow />
          <HomeFAQ />
          <NewsletterCTA />
        </main>
        <Footer />
      </div>
    </>
  );
}
