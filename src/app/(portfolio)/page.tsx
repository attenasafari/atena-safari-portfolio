import { CareerTimeline } from "@/components/CareerTimeline";
import { FeaturedCases } from "@/components/FeaturedCases";
import { Hero } from "@/components/Hero";
import { HowIWork } from "@/components/HowIWork";
import { TokenPlayground } from "@/components/TokenPlayground";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Atena Safari — Product Design Lead",
  description:
    "Atena Safari, Product Design Lead. Istanbul, Türkiye · Open to remote (EMEA/Global). Case studies in marketplace and fintech product design.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedCases />
      <TokenPlayground />
      <HowIWork />
      <CareerTimeline />
    </>
  );
}
