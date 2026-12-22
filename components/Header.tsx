"use client";

import logo from "@/assets/imgs/logo-mark-light.png";
import MobileMenu from "@/components/header/MobileMenu";
import NavDropdown from "@/components/header/NavDropdown";
import NavLink from "@/components/header/NavLink";
import { navCta, navItems, navSignIn } from "@/components/header/nav-data";
import Button from "@/components/ui/Button";
import Image from "next/image";
import { useEffect, useState } from "react";
import Link from "next/link";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => event.key === "Escape" && setIsMenuOpen(false);
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  return (
    <header className="sticky top-0 z-50 bg-ink">
      {/* logo left · links centered · CTA right */}
      <div className="container flex h-18 items-center justify-between gap-6 border-b border-white/10 md:h-21 md:grid md:grid-cols-[1fr_auto_1fr]">
        <Link href="/" aria-label="PRO RCS home" className="shrink-0 justify-self-start">
          <Image src={logo} alt="PRO RCS" priority className="h-8 w-auto sm:h-10" />
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-6 lg:gap-8">
            {navItems.map((item) => {
              const linkProps = {
                className: "py-2 font-sans text-[15px] font-medium text-white/80 transition-colors hover:text-primary",
                activeClassName: "text-white shadow-[0_5px_0_-2px_var(--primary)]",
              };
              return (
                <li key={item.href}>
                  {item.children ? <NavDropdown item={{ ...item, children: item.children }} {...linkProps} /> : <NavLink item={item} {...linkProps} />}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3 justify-self-end sm:gap-6">
          <a href={navSignIn.href} className="hidden font-sans text-[15px] font-semibold text-primary transition-colors hover:text-primary-dark sm:inline lg:text-base">
            {navSignIn.label}
          </a>
          <Button href={navCta.href} className="hidden min-h-11 sm:inline-flex lg:px-7 lg:text-base">
            {navCta.label}
          </Button>
          <button
            type="button"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="flex size-10 flex-col items-center justify-center gap-1.5 rounded-full md:hidden"
          >
            <span className={`h-0.5 w-5 bg-white transition-transform ${isMenuOpen ? "translate-y-1 rotate-45" : ""}`} />
            <span className={`h-0.5 w-5 bg-white transition-transform ${isMenuOpen ? "-translate-y-1 -rotate-45" : ""}`} />
          </button>
        </div>
      </div>

      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </header>
  );
};

export default Header;
