import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import Link from "next/link";
import { ContentContainer } from "@components/custom/ContentContainer";
import { PageContainer } from "@components/custom/PageContainer";
import { Paths } from "@utils/paths";

export async function generateMetadata() {
  const t = await getTranslations();

  return {
    title: t("meta.pages.meetings.title"),
    description: t("meta.pages.meetings.description"),
  };
}

const Meetings = () => {
  const t = useTranslations();
  return (
    <PageContainer>
      <ContentContainer>
        <div className="site-width">
          <h1 className="page-title">{t("offers.meetings.title")}</h1>
          <p className="mt-3 text-primary">{t("offers.meetings.subtitle")}</p>
          <p className="mt-5 max-w-[60ch] leading-relaxed">
            {t("offers.meetings.description")}
          </p>
          <Link href={Paths.Contact} className="action-primary mt-6">
            {t("home.contactWithUs")}
          </Link>
        </div>
      </ContentContainer>
    </PageContainer>
  );
};

export default Meetings;
