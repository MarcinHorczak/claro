import { Mail, Phone } from "lucide-react";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { ContentContainer } from "@components/custom/ContentContainer";
import { PageContainer } from "@components/custom/PageContainer";

export const generateMetadata = async () => {
  const t = await getTranslations();

  return {
    title: t("meta.pages.contact.title"),
    description: t("meta.pages.contact.description"),
  };
};

const Contact = () => {
  const t = useTranslations();
  return (
    <PageContainer>
      <ContentContainer>
        <div className="site-width contact-page">
          <h1 className="page-title">{t("navigation.contact")}</h1>
          <p className="mt-5 leading-relaxed">{t("contact.description")}</p>
          <div className="contact-methods">
            <a href="tel:+48519770996" className="contact-method">
              <Phone size={22} aria-hidden="true" />
              <span>{t("footer.phone")}</span>
            </a>
            <a href="mailto:claro.rozwoj@gmail.com" className="contact-method">
              <Mail size={22} aria-hidden="true" />
              <span className="break-words">{t("footer.email")}</span>
            </a>
          </div>
        </div>
      </ContentContainer>
    </PageContainer>
  );
};

export default Contact;
