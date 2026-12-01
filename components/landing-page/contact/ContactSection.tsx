import ContactDetails from "./ContactDetails";
import ContactForm from "./ContactForm";
import { contactSectionContent } from "./data";
import HeadingBlock from "@/components/ui/HeadingBlock";
import { Reveal } from "@/components/ui/motion";

const ContactSection = () => {
  const { badge, heading, description } = contactSectionContent;

  return (
    <section id="contact" className="bg-ink py-20 sm:py-24">
      <div className="container grid items-start gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div className="flex flex-col gap-8">
          <HeadingBlock badge={badge} heading={heading} description={description} tone="inverse" size="compact" />
          <Reveal delay={0.2}>
            <ContactDetails />
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
};

export default ContactSection;
