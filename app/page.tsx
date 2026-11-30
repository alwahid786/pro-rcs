import {
  CaseStudySection,
  ContactSection,
  FaqSection,
  Hero,
  HowItWorksSection,
  TrackRecordSection,
  WhatWeBuildSection,
  WhoWeHelpSection,
} from "@/components/landing-page";

export default function Home() {
  return (
    <>
      <Hero />
      <TrackRecordSection />
      <WhoWeHelpSection />
      <WhatWeBuildSection />
      <HowItWorksSection />
      <CaseStudySection />
      <FaqSection />
      <ContactSection />
    </>
  );
}
