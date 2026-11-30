import logo from "@/assets/imgs/logo-light.png";
import { footerContent, footerLinks } from "@/components/footer/footer-data";
import Image from "next/image";
import ScrollLink from "@/components/ui/ScrollLink";

const Footer = () => {
  return (
    <footer className="bg-ink">
      <div className="container flex flex-col gap-6 border-t border-white/10 py-8 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
          <Image src={logo} alt="PRO RCS" className="h-8 w-auto self-start" />
          <p className="font-sans text-xs text-white/60">{footerContent.company}</p>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {footerLinks.map((link) => (
              <li key={link.label}>
                <ScrollLink href={link.href} className="font-sans text-xs text-white/60 transition-colors hover:text-white">
                  {link.label}
                </ScrollLink>
              </li>
            ))}
          </ul>
        </nav>

        <p className="font-sans text-xs text-white/60">{footerContent.copyright}</p>
      </div>
    </footer>
  );
};

export default Footer;
