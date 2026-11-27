import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import { Heading } from "@components/ui/typography";
import { Paths } from "@utils/paths";
import { ContentContainer } from "../ContentContainer";

interface CoachingSectionProps {
  title: string;
  subtitle: string;
  descriptionKey: string;
  image: string;
  reverse?: boolean;
}

export const CoachingSection = ({
  title,
  subtitle,
  descriptionKey,
  image,
  reverse = false,
}: CoachingSectionProps) => {
  const t = useTranslations();

  return (
    <ContentContainer
      bgColor={reverse ? "bg-[var(--surface-sage)]" : "bg-background"}
    >
      <section
        className={`coaching-section site-width ${reverse ? "coaching-reverse" : ""}`}
        id={reverse ? "relacje" : "indywidualny"}
      >
        <div className="coaching-image">
          <Image
            unoptimized
            src={image}
            alt={title}
            fill
            priority={!reverse}
            sizes="(max-width: 767px) 100vw, 45vw"
          />
        </div>
        <div className="coaching-copy">
          <Heading
            as={reverse ? "h2" : "h1"}
            variant={reverse ? "section" : "page"}
            className="mb-3"
          >
            {title}
          </Heading>
          <p className="mb-6 text-muted-foreground">{subtitle}</p>
          <div className="space-y-5">
            {t.rich(descriptionKey, {
              p: (chunks) => <p className="leading-relaxed">{chunks}</p>,
            })}
          </div>
          <Link className="action-text mt-4" href={Paths.Contact}>
            {t("home.contactWithUs")}
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </ContentContainer>
  );
};
