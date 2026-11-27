import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import Link from "next/link";
import { ClaroLetters } from "@components/custom/ClaroLetters";
import { PageContainer } from "@components/custom/PageContainer";
import { Paths } from "@utils/paths";

export const generateMetadata = async () => {
  const t = await getTranslations();

  return { description: t("meta.pages.home.description") };
};

const Home = () => {
  const t = useTranslations();
  const aboutIntroduction = t("about.introduction");
  const aboutPreview =
    aboutIntroduction.length > 160
      ? `${aboutIntroduction.slice(0, 160).replace(/\s+\S*$/, "")}…`
      : aboutIntroduction;
  const offers = [
    {
      title: "offers.coaching.life.title",
      description: "offers.coaching.life.subtitle",
      href: `${Paths.Coaching}#indywidualny`,
    },
    {
      title: "offers.coaching.relationship.title",
      description: "offers.coaching.relationship.subtitle",
      href: `${Paths.Coaching}#relacje`,
    },
    {
      title: "navigation.offers.workshops",
      description: "offers.workshops.subtitle",
      href: Paths.Workshops,
    },
  ];
  return (
    <PageContainer noTopPadding noBottomPadding>
      <div id="main-content">
        <section className="home-hero">
          <div className="site-width hero-grid">
            <div className="hero-copy">
              {t.rich("home.shortDescription", {
                h1: (chunks) => <h1>{chunks}</h1>,
                p: (chunks) => <p className="hero-description">{chunks}</p>,
              })}
              <div className="hero-actions">
                <Link className="action-primary" href={Paths.Contact}>
                  {t("home.contactWithUs")}
                  <ArrowRight size={18} />
                </Link>
                <a className="action-text" href="#oferta">
                  {t("navigation.offers.title")}
                  <ArrowRight size={18} />
                </a>
              </div>
            </div>
          </div>
        </section>
        <section id="oferta" className="site-width home-offers">
          <div className="section-intro">
            <h2>{t("navigation.offers.title")}</h2>
          </div>
          <div className="offer-list">
            {offers.map((offer) => (
              <Link key={offer.title} href={offer.href} className="offer-link">
                <h3>{t(offer.title)}</h3>
                <p>{t(offer.description)}</p>
                <span>
                  <ArrowRight size={20} />
                </span>
              </Link>
            ))}
          </div>
        </section>
        <section className="home-about">
          <div className="site-width about-grid about-preview">
            <div className="about-photo">
              <Image
                unoptimized
                src="/images/ula.webp"
                alt={t("about.name")}
                fill
                sizes="(max-width: 767px) 200px, 240px"
              />
            </div>
            <div className="about-copy">
              <h2>{t("about.name")}</h2>
              <p>{aboutPreview}</p>
              <Link className="action-text" href={Paths.About}>
                {t("navigation.about")}
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>
        <section
          className="site-width home-values"
          aria-labelledby="values-title"
        >
          <div className="section-intro">
            <h2 id="values-title">{t("name")}</h2>
          </div>
          <div className="principles-list">
            {[
              { letter: "c", image: "bible" },
              { letter: "l", image: "grow" },
              { letter: "a", image: "active" },
              { letter: "r", image: "deep" },
              { letter: "o", image: "hands" },
            ].map(({ letter, image }, index) => (
              <article key={letter} className="principle">
                <div className="principle-photo">
                  <Image
                    unoptimized
                    src={`/home/thumbnails/${image}.webp`}
                    alt=""
                    fill
                    sizes="(max-width: 767px) 80px, 160px"
                  />
                </div>
                <div className="principle-heading">
                  <h3>{t(`home.${letter}.title`)}</h3>
                  <ClaroLetters letterIndex={index} />
                </div>
                <div className="principle-description">
                  {t.rich(`home.${letter}.description`, {
                    p: (chunks) => <p>{chunks}</p>,
                  })}
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </PageContainer>
  );
};

export default Home;
