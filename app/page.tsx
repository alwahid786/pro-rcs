import {
  CaseStudySection,
  ChallengeSection,
  FaqSection,
  Hero,
  HowItWorksSection,
  IndustriesSection,
  ServicesSection,
  TrackRecordSection,
} from "@/components/landing-page";

export default function Home() {
  return (
    <>
      <Hero />
      <TrackRecordSection />
      <ChallengeSection />
      <ServicesSection />
      <IndustriesSection />
      <HowItWorksSection />
      <CaseStudySection />
      <FaqSection />
    </>
  );
}
