import {
  aboutPageHero,
  AskSection,
  ExpertsSection,
  HistorySection,
  MissionSection,
  ReachSection,
  ValuesSection,
} from "@/components/about-page";
import PageHero from "@/components/ui/PageHero";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | PRO RCS Restaurant Consulting Services",
  description:
    "PRO RCS was founded by seasoned restaurant professionals. Our history, mission and vision, core values, and how we help restaurant brands grow across the U.S., Canada and GCC.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero {...aboutPageHero} />
      <HistorySection />
      <MissionSection />
      <ValuesSection />
      <ExpertsSection />
      <ReachSection />
      <AskSection />
    </>
  );
}
