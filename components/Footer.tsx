import logo from "@/assets/imgs/logo-light.png";
import { footerColumns, footerContent, footerLegalLinks } from "@/components/footer/footer-data";
import PageLink from "@/components/ui/PageLink";
import Image from "next/image";
import Link from "next/link";

const linkClass = "transition-colors hover:text-primary";

const Footer = () => {
  return (
    <footer className="overflow-hidden bg-linear-to-b from-ink to-[#0e0e0d] font-sans text-[#c9c7c1]">
      <div className="container py-10 lg:pt-16">
        <div className="grid grid-cols-2 gap-x-5 gap-y-9 md:grid-cols-4 md:gap-x-8 md:gap-y-12 lg:grid-cols-[1.9fr_1.15fr_1.05fr_0.8fr_1.1fr]">
          <div className="col-span-full lg:col-span-1">
            <Link href="/" aria-label="PRO RCS home" className="inline-block">
              <Image src={logo} alt="PRO RCS" className="h-10 w-auto" />
            </Link>
            <p className="mt-4.5 max-w-[26.25rem] text-[15px] leading-[1.6] lg:max-w-[18.125rem]">{footerContent.about}</p>
          </div>

          {footerColumns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="mb-3 text-[15px] leading-[1.4] font-semibold text-white">{column.title}</h2>
              <ul>
                {column.links.map((link) => (
                  <li key={link.label}>
                    <PageLink link={link} className={`inline-block py-2 text-[15px] md:py-1.25 ${linkClass}`} />
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>


        <div className="mt-12 flex flex-wrap gap-x-6 gap-y-1.5 border-t border-white/10 pt-6 text-sm md:mt-16 md:pt-8">
          {footerLegalLinks.map((link) => (
            <PageLink key={link.label} link={link} className={`font-medium text-white ${linkClass}`} />
          ))}
          <p className="w-full md:ml-auto md:w-auto">{footerContent.copyright}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
