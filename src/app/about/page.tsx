import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import Link from "next/link";
import { ContentContainer } from "@components/custom/ContentContainer";
import { PageContainer } from "@components/custom/PageContainer";
import { Paths } from "@utils/paths";

const AboutImage = { src: "/images/ula.webp" };

export async function generateMetadata() {
  const t = await getTranslations();

  return {
    title: t("meta.pages.about.title"),
    description: t("meta.pages.about.description"),
  };
}

const About = () => {
  const t = useTranslations();

  return (
    <PageContainer>
      <ContentContainer>
        <div className="site-width about-profile">
          <header className="about-copy profile-introduction">
            <h1 className="page-title">{t("about.name")}</h1>
            <p>{t("about.introduction")}</p>
          </header>
          <div className="about-copy profile-qualifications">
            <p>{t("about.qualifications")}</p>
          </div>
          <div className="about-photo profile-photo">
            <Image
              unoptimized
              src={AboutImage.src}
              alt={t("about.name")}
              fill
              priority
              sizes="(max-width: 767px) 100vw, 400px"
            />
          </div>
          <div className="about-copy profile-approach">
            <p>{t("about.approach")}</p>
            <Link className="action-text" href={Paths.Contact}>
              {t("home.contactWithUs")} <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </ContentContainer>
    </PageContainer>
  );
};

export default About;
