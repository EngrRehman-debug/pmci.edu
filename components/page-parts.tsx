import type { CSSProperties, ReactNode } from "react";
import { Reveal } from "./motion";
import { ArrowButton, Img, SectionLabel as SectionLabelInline, cx } from "./ui";
import { AdmissionForm } from "./forms";

/**
 * Title + two side-by-side images, followed by the page's card list in the same section
 * (Programs, Class and Career listing heroes). `gaps` / `topGaps` are [desktop, tablet, phone]:
 * the gap above the card list and the gap between title and images.
 */
export function TitleImagesHero({
  title,
  images,
  small,
  gaps = [120, 60, 40],
  topGaps = gaps,
  children,
}: {
  title: string;
  images: string[];
  small?: boolean;
  gaps?: [number, number, number];
  topGaps?: [number, number, number];
  children?: ReactNode;
}) {
  const vars = {
    "--g": `${gaps[0]}px`,
    "--gt": `${gaps[1]}px`,
    "--gp": `${gaps[2]}px`,
    "--tg": `${topGaps[0]}px`,
    "--tgt": `${topGaps[1]}px`,
    "--tgp": `${topGaps[2]}px`,
  } as CSSProperties;
  return (
    <section className="section-x hero-pt sec-pb">
      <div className="container-x flex flex-col gap-[var(--g)] max-lg:gap-[var(--gt)] max-md:gap-[var(--gp)]" style={vars}>
        <div className="flex flex-col gap-[var(--tg)] max-lg:gap-[var(--tgt)] max-md:gap-[var(--tgp)]">
          <Reveal delay={small ? 0 : 0.2} y={20} as="h1" className={cx(small ? "t-h1-sm" : "t-h1", "text-center text-brand")}>
            {title}
          </Reveal>
          <div className="grid grid-cols-2 gap-[20px] max-md:gap-[16px]">
            {images.slice(0, 2).map((src, i) => (
              <Reveal
                key={src}
                delay={i ? 0.6 : 0.4}
                x={i ? 50 : -50}
                y={0}
                className="relative h-[440px] overflow-hidden rounded-[10px] max-lg:aspect-[640/440] max-lg:h-auto"
              >
                <Img src={src} alt="" eager className="absolute inset-0 h-full w-full object-cover" />
              </Reveal>
            ))}
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}

/** Image left, text right hero (Event, Team, FAQ listing pages). */
export function SplitHero({
  image,
  title,
  text,
  button,
  imageWidth = 450,
  contentWidth = 850,
  align = "start",
  titleGap = 8,
  textWidth = 800,
  tabletPad = 50,
  fadeOnly,
}: {
  image: string;
  title: string;
  text: string;
  button: { label: string; href: string };
  imageWidth?: number;
  contentWidth?: number;
  align?: "start" | "center" | "end";
  titleGap?: number;
  textWidth?: number;
  /** Left padding of the text column on tablet (it stays beside the image there). */
  tabletPad?: number;
  /** Team page: the hero container only fades in (no y offset). */
  fadeOnly?: boolean;
}) {
  return (
    <section className="section-x hero-pt half-pb">
      <Reveal delay={0.2} y={fadeOnly ? 0 : 50} className="container-x flex justify-between max-md:flex-col max-md:gap-[32px]">
        <div
          className="relative h-[520px] shrink-0 overflow-hidden rounded-[10px] max-md:h-auto max-md:!w-full"
          style={{ width: imageWidth, aspectRatio: `${imageWidth} / 520` }}
        >
          <Img src={image} alt="" eager className="absolute inset-0 h-full w-full object-cover" />
        </div>
        <div
          className={cx(
            "flex max-w-full flex-col gap-[50px] pl-[50px] max-lg:!w-auto max-lg:min-w-0 max-lg:flex-1 max-lg:gap-[32px] max-lg:pl-[var(--tp)] max-md:!w-full max-md:flex-none max-md:gap-[24px] max-md:pl-0 max-md:self-start",
            align === "start" ? "self-start" : align === "center" ? "self-center" : "self-end",
          )}
          style={{ width: contentWidth, "--tp": `${tabletPad}px` } as CSSProperties}
        >
          <div className="flex flex-col" style={{ gap: titleGap }}>
            <h1 className="t-h1-sm text-brand">{title}</h1>
            <p className="t-body" style={{ maxWidth: textWidth }}>
              {text}
            </p>
          </div>
          <div>
            <ArrowButton href={button.href} label={button.label} />
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/** Centered detail-page heading (class / event / team / blog / career detail). */
export function DetailTitle({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <section className="section-x hero-pt half-pb">
      <Reveal delay={0.2} className={cx("container-x flex flex-col items-center gap-[20px] text-center", className)}>
        {children}
      </Reveal>
    </section>
  );
}

/** Rich text from the CMS. */
export function Rich({ html, className }: { html: string; className?: string }) {
  return <div className={cx("rich flex flex-col gap-[20px]", className)} dangerouslySetInnerHTML={{ __html: html }} />;
}

export function Chip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cx("hairline inline-flex items-center rounded-[6px] bg-white px-[14px] py-[10px] text-[14px] leading-[14px] font-medium text-brand", className)}>
      {children}
    </span>
  );
}

/** Admission block (home and event detail). */
export function AdmissionBlock({
  label,
  title,
  image,
  submitLabel,
  subjects,
  programs,
  left,
}: {
  label: string;
  title: string;
  image: string;
  submitLabel: string;
  subjects: string[];
  programs: string[];
  left?: boolean;
}) {
  return (
    <section className="relative overflow-hidden bg-soft section-x sec-py">
      <div className={cx("container-x relative flex flex-col sec-gap", left ? "items-start" : "items-center")}>
        <Reveal delay={0.2} className={cx("flex max-w-full flex-col gap-[20px]", left ? "w-[600px] items-start" : "w-[430px] items-center text-center")}>
          <SectionLabelInline>{label}</SectionLabelInline>
          <h3 className="t-h2 whitespace-pre-line text-brand">{title}</h3>
        </Reveal>
        <div className="flex w-full justify-between gap-[40px] max-lg:flex-col">
          <Reveal delay={0.4} className="relative h-[500px] w-[430px] shrink-0 overflow-hidden rounded-[10px] max-lg:w-full max-md:h-[360px]">
            <Img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
          </Reveal>
          <Reveal delay={0.6} className="w-[800px] max-w-full">
            <AdmissionForm subjects={subjects} programs={programs} submitLabel={submitLabel} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
