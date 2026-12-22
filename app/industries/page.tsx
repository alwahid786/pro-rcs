import { industriesContent } from "@/components/landing-page/industries/data";
import { ExpertsSection } from "@/components/about-page";
import { IndustryDetail, industriesPageHero } from "@/components/industries-page";
import PageHero from "@/components/ui/PageHero";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Industries | PRO RCS Restaurant Consulting Services",
  description:
    "Consulting for full-service restaurants, quick service restaurants, cafes and bakeries, catering and events, and food trucks and pop-ups across the U.S., Canada and GCC.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero {...industriesPageHero} />
      {industriesContent.industries.map((industry, index) => (
        <IndustryDetail key={industry.id} industry={industry} tinted={index % 2 === 1} />
      ))}
      {/* same section as the About page; cream so it stands apart from the last (white) industry */}
      <ExpertsSection tinted />
    </>
  );
}
