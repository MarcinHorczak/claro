import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { CoachingSection } from "@components/custom/CoachingSection";
import { ContentContainer } from "@components/custom/ContentContainer";
import { InfoCard } from "@components/custom/InfoCard";
import { PageContainer } from "@components/custom/PageContainer";

export const generateMetadata = async () => {
  const t = await getTranslations();

  return {
    title: t("meta.pages.coaching.title"),
    description: t("meta.pages.coaching.description"),
  };
};

const Coaching = () => {
  const t = useTranslations();

  return (
    <PageContainer noTopPadding noBottomPadding>
      <CoachingSection
        title={t("offers.coaching.life.title")}
        subtitle={t("offers.coaching.life.subtitle")}
        descriptionKey="offers.coaching.life.description"
        image="/images/session-1.webp"
      />
      <CoachingSection
        title={t("offers.coaching.relationship.title")}
        subtitle={t("offers.coaching.relationship.subtitle")}
        descriptionKey="offers.coaching.relationship.description"
        image="/images/session-2.webp"
        reverse
      />
      <ContentContainer>
        <div className="site-width py-12 md:py-16">
          <div className="mx-auto max-w-4xl space-y-8 md:space-y-12">
            <InfoCard
              titleKey="offers.coaching.placeForYou.title"
              descriptionKey="offers.coaching.placeForYou.description"
            />
            <InfoCard
              titleKey="offers.coaching.format.title"
              descriptionKey="offers.coaching.format.description"
            />
          </div>
        </div>
      </ContentContainer>
    </PageContainer>
  );
};

export default Coaching;
