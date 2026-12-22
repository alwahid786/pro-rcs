import { servicesContent } from "@/components/landing-page/services/data";
import { JourneySection, ServiceDetail, servicesPageHero } from "@/components/services-page";
import PageHero from "@/components/ui/PageHero";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services | PRO RCS Restaurant Consulting Services",
  description:
    "Franchise development and sales, supply chain management, operations, design and build support, culinary and menu development, and market strategy for restaurant brands.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero {...servicesPageHero} />
      {servicesContent.services.map((service, index) => (
        <ServiceDetail key={service.id} service={service} tinted={index % 2 === 1} />
      ))}
      <JourneySection />
    </>
  );
}
