import { useTranslations } from "next-intl";
import Link from "next/link";
import { PageContainer } from "@components/custom/PageContainer";
import { Paths } from "@utils/paths";

export default function NotFound() {
  const t = useTranslations();
  return (
    <PageContainer>
      <div className="site-width">
        <h1 className="page-title">404</h1>
        <p className="mt-5 max-w-[55ch] leading-relaxed">
          {t("notFound.description")}
        </p>
        <Link href={Paths.Home} className="action-primary mt-6">
          {t("notFound.backToHome")}
        </Link>
      </div>
    </PageContainer>
  );
}
