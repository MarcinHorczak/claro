"use client";

import { ForwardRefExoticComponent } from "react";
import { LucideProps, Mail, Phone } from "lucide-react";
import { useTranslations } from "next-intl";
import { Text } from "@components/ui/typography";

interface FooterItemProps {
  value: string;
  href: string;
  icon: ForwardRefExoticComponent<LucideProps>;
}

const FooterItem = ({ value, href, icon: Icon }: FooterItemProps) => (
  <a
    href={href}
    className="flex min-h-11 items-center gap-3 text-primary-foreground transition-colors hover:cursor-pointer hover:text-white md:justify-center"
  >
    <Icon size={22} strokeWidth={1.5} aria-hidden="true" className="shrink-0" />
    <Text className="min-w-0 break-words">{value}</Text>
  </a>
);

export const Footer = () => {
  const t = useTranslations();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-4xl px-6 py-16">
        <div className="space-y-8 md:text-center">
          <h2 id="contact-title" className="text-2xl font-medium">
            {t("home.contactWithUs")}
          </h2>
          <div className="flex flex-col justify-center gap-6 md:flex-row md:items-center">
            <FooterItem
              value={t("footer.phone")}
              href={`tel:${t("footer.phone").split(" ").join("")}`}
              icon={Phone}
            />
            <FooterItem
              value={t("footer.email")}
              href={`mailto:${t("footer.email")}`}
              icon={Mail}
            />
          </div>
          <div className="border-t border-white/20 pt-8">
            <p className="text-sm text-primary-foreground">
              {t("footer.copyright", { year: new Date().getFullYear() })}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
