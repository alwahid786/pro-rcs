import { ContactSection } from "@/components/landing-page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with our team. Send us a message and we'll get back to you shortly.",
};

const ContactPage = () => {
  return (
    <main className="flex-1 overflow-x-clip">
      <ContactSection />
    </main>
  );
};

export default ContactPage;
