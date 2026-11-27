"use client";

import { ArrowRight, Menu } from "lucide-react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@components/ui/sheet";
import { Paths } from "@utils/paths";

export const Navigation = () => {
  const t = useTranslations();
  const pathname = usePathname();
  const links = [
    { href: Paths.Home, name: t("navigation.home") },
    { href: Paths.About, name: t("navigation.about") },
    { href: Paths.Coaching, name: t("navigation.offers.coaching") },
    { href: Paths.Workshops, name: t("navigation.offers.workshops") },
  ];
  // Next rewrites keep the Polish public URLs; internal paths may also be rendered.
  const active = (href: string) =>
    pathname === href ||
    (href === Paths.About && pathname === "/about") ||
    (href === Paths.Workshops && pathname === "/workshops") ||
    (href === Paths.Contact && pathname === "/contact");
  return (
    <>
      <nav aria-label="Nawigacja główna" className="desktop-navigation">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active(link.href) ? "page" : undefined}
          >
            {link.name}
          </Link>
        ))}
        <Link
          className="nav-contact"
          href={Paths.Contact}
          aria-current={active(Paths.Contact) ? "page" : undefined}
        >
          {t("navigation.contact")}
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </nav>
      <div className="mobile-navigation">
        <Sheet>
          <SheetTrigger className="menu-trigger" aria-label="Otwórz menu">
            <Menu size={25} />
          </SheetTrigger>
          <SheetContent
            side="right"
            className="w-[min(88vw,380px)] overflow-y-auto bg-background px-6 pt-16"
          >
            <SheetHeader className="text-left">
              <SheetTitle className="text-2xl text-primary">CLARO</SheetTitle>
            </SheetHeader>
            <nav aria-label="Nawigacja mobilna" className="mobile-links">
              {links.map((link) => (
                <SheetClose asChild key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active(link.href) ? "page" : undefined}
                  >
                    {link.name}
                    <ArrowRight size={18} />
                  </Link>
                </SheetClose>
              ))}
              <SheetClose asChild>
                <Link
                  className="action-primary"
                  href={Paths.Contact}
                  aria-current={active(Paths.Contact) ? "page" : undefined}
                >
                  {t("navigation.contact")}
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </SheetClose>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
};
