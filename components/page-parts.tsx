import type { ReactNode } from "react";
import { Reveal } from "./motion";
import { ArrowButton, Img, SectionLabel as SectionLabelInline, cx } from "./ui";
import { AdmissionForm } from "./forms";

/** Title + two side-by-side images (Programs, Class and Career listing heroes). */
export function TitleImagesHero({ title, images, small, gap = 120 }: { title: string; images: string[]; small?: boolean; gap?: number }) {
  return (
    <section className="section-x pt-[200px] pb-[120px] max-lg:pt-[160px] max-lg:pb-[100px] max-md:pt-[130px] max-md:pb-[80px]">
      <div className="container-x flex flex-col max-md:!gap-[40px]" style={{ gap }}>
        <Reveal delay={0.2} as="h1" className={cx(small ? "t-h1-sm" : "t-h1", "text-center text-brand")}>
          {title}
        </Reveal>
        <Reveal delay={0.4} className="grid grid-cols-2 gap-[20px] max-md:grid-cols-1">
          {images.slice(0, 2).map((src) => (
            <div key={src} className="relative h-[440px] overflow-hidden rounded-[10px] max-lg:h-[340px] max-md:h-[260px]">
              <Img src={src} alt="" eager className="absolute inset-0 h-full w-full object-cover" />
            </div>
          ))}
        </Reveal>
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
}) {
  return (
    <section className="section-x pt-[200px] pb-[60px] max-lg:pt-[160px] max-md:pt-[130px] max-md:pb-[40px]">
      <div className="container-x flex justify-between max-lg:flex-col max-lg:gap-[40px]">
        <Reveal delay={0.2} className="relative h-[520px] shrink-0 overflow-hidden rounded-[10px] max-lg:!w-full max-md:h-[380px]" style={{ width: imageWidth }}>
          <Img src={image} alt="" eager className="absolute inset-0 h-full w-full object-cover" />
        </Reveal>
        <Reveal
          delay={0.4}
          className={cx(
            "flex max-w-full flex-col gap-[50px] pl-[50px] max-lg:!w-full max-lg:pl-0 max-md:gap-[30px]",
            align === "start" ? "self-start" : align === "center" ? "self-center" : "self-end",
          )}
          style={{ width: contentWidth }}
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
        </Reveal>
      </div>
    </section>
  );
}

/** Centered detail-page heading (class / event / team / blog / career detail). */
export function DetailTitle({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <section className="section-x pt-[200px] pb-[80px] max-lg:pt-[160px] max-md:pt-[130px] max-md:pb-[50px]">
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
    <section className="relative overflow-hidden bg-soft section-x py-[120px] max-md:py-[80px]">
      <div className={cx("container-x relative flex flex-col gap-[80px] max-md:gap-[48px]", left ? "items-start" : "items-center")}>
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
