import { ReactNode } from "react";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages, getTranslations } from "next-intl/server";
import { Footer } from "@components/custom/Footer";
import { Header } from "@components/custom/Header";
import "../globals.css";

const UlaImage = { src: "/images/ula.webp" };

const BASE_URL = "https://clarorozwoj.pl";

export const generateMetadata = async () => {
  const t = await getTranslations();

  const organizationStructuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "CLARO - Urszula Horczak",
    description: t("meta.pages.home.description"),
    url: BASE_URL,
    telephone: "+48519770996",
    email: "claro.rozwoj@gmail.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Imielin",
      addressRegion: "Śląskie",
      addressCountry: "PL",
    },
    serviceType: ["Life Coaching", "Coaching Relacji", "Warsztaty Rozwojowe"],
  };

  return {
    metadataBase: new URL(BASE_URL),
    title: { default: t("meta.title"), template: `%s | ${t("meta.title")}` },
    keywords: t("meta.keywords"),
    authors: [{ name: t("meta.author") }],
    creator: t("meta.author"),
    publisher: t("meta.author"),
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      type: "website",
      locale: "pl_PL",
      url: BASE_URL,
      siteName: "CLARO",
      images: [
        {
          url: UlaImage.src,
          alt: t("meta.title"),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      images: [UlaImage.src],
    },
    verification: { google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION },
    alternates: { canonical: BASE_URL },
    other: {
      "application/ld+json": JSON.stringify(organizationStructuredData),
    },
  };
};

const RootLayout = async ({ children }: Readonly<{ children: ReactNode }>) => {
  const [locale, messages, t] = await Promise.all([
    getLocale(),
    getMessages(),
    getTranslations(),
  ]);

  return (
    <html lang={locale} data-scroll-behavior="smooth">
      <body>
        <NextIntlClientProvider
          messages={{
            navigation: messages.navigation,
            home: { contactWithUs: t("home.contactWithUs") },
            footer: messages.footer,
          }}
        >
          <div className="flex min-h-screen flex-col">
            <Header />
            <main id="page-content" tabIndex={-1} className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </NextIntlClientProvider>
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
};

export default RootLayout;
