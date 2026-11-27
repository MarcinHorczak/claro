import { useTranslations } from "next-intl";
import Link from "next/link";
import { Paths } from "@utils/paths";

interface InfoCardProps {
  titleKey: string;
  descriptionKey: string;
}

export const InfoCard = ({ titleKey, descriptionKey }: InfoCardProps) => {
  const t = useTranslations();

  return (
    <section className="w-full rounded-xl bg-[var(--surface-warm)] p-6 md:p-10">
      <h2 className="mb-5 text-2xl font-medium text-[var(--ink-deep)]">
        {t(titleKey)}
      </h2>
      {t.rich(descriptionKey, {
        div: (chunks) => <div className="space-y-4">{chunks}</div>,
        p: (chunks) => (
          <p className="max-w-[70ch] text-base leading-relaxed">{chunks}</p>
        ),
        ul: (chunks) => (
          <ul className="text-md space-y-2 leading-relaxed text-foreground">
            {chunks}
          </ul>
        ),
        li: (chunks) => (
          <li className="text-md flex items-start leading-relaxed text-foreground">
            <span className="mr-3.5 mt-[0.625rem] h-2 w-2 flex-shrink-0 rounded-full bg-primary"></span>
            {chunks}
          </li>
        ),
        h3: (chunks) => <h3 className="text-md font-bold">{chunks}</h3>,
        contactLink: (chunks) => (
          <Link href={Paths.Contact} className="text-primary underline">
            {chunks}
          </Link>
        ),
        text: (chunks) => <p className="text-base leading-relaxed">{chunks}</p>,
        bold: (chunks) => (
          <span className="font-bold text-primary">{chunks}</span>
        ),
        italic: (chunks) => <span className="italic">{chunks}</span>,
      })}
    </section>
  );
};
