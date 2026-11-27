import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import Link from "next/link";
import { ContentContainer } from "@components/custom/ContentContainer";
import { InfoCard } from "@components/custom/InfoCard";
import { PageContainer } from "@components/custom/PageContainer";
import { Heading } from "@components/ui/typography";
import { Paths } from "@utils/paths";

export async function generateMetadata() {
  const t = await getTranslations();

  return {
    title: t("meta.pages.workshops.title"),
    description: t("meta.pages.workshops.description"),
  };
}

const Workshops = () => {
  const t = useTranslations();

  return (
    <PageContainer>
      <div className="flex flex-col gap-16">
        <ContentContainer>
          <div className="site-width flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <Heading as="h1" variant="page">
                {t("offers.workshops.title")}
              </Heading>
              <i className="text-primary">{t("offers.workshops.subtitle")}</i>
            </div>
            <p className="max-w-2xl whitespace-pre-wrap leading-relaxed text-muted-foreground">
              {t("offers.workshops.description")}
            </p>
            <Link
              href={Paths.Contact}
              className="action-primary mt-2 self-start"
            >
              {t("home.contactWithUs")}{" "}
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </ContentContainer>
        <ContentContainer>
          <div className="site-width grid gap-8 md:grid-cols-2">
            {["workshopsInfo", "workshopsTopic", "workshopsIf"].map(
              (key, index) => (
                <div
                  key={key}
                  className={`flex ${index === 0 ? "md:col-span-2" : ""}`}
                >
                  <InfoCard
                    titleKey={`offers.workshops.${key}.title`}
                    descriptionKey={`offers.workshops.${key}.description`}
                  />
                </div>
              ),
            )}
          </div>
        </ContentContainer>
      </div>
    </PageContainer>
  );
};

export default Workshops;
