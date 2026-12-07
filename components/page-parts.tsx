import type { ReactNode } from "react";
import { Reveal } from "./motion";
import { ArrowButton, Img, SectionLabel as SectionLabelInline, cx } from "./ui";
import { AdmissionForm } from "./forms";

/** Title + two side-by-side images (Programs, Class and Career listing heroes). */
export function TitleImagesHero({ title, images, small }: { title: string; images: string[]; small?: boolean }) {
  return (
    <section className="section-x pt-[200px] pb-[120px] max-lg:pt-[160px] max-lg:pb-[100px] max-md:pt-[130px] max-md:pb-[80px]">
      <div className="container-x flex flex-col gap-[80px] max-md:gap-[50px]">
        <Reveal delay={0.2} as="h1" className={cx(small ? "t-h1-sm" : "t-h1", "mx-auto max-w-[800px] text-center text-brand capitalize")}>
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
  bottom,
}: {
  image: string;
  title: string;
  text: string;
  button: { label: string; href: string };
  imageWidth?: number;
  bottom?: boolean;
}) {
  return (
    <section className="section-x pt-[200px] pb-[120px] max-lg:pt-[160px] max-lg:pb-[100px] max-md:pt-[130px] max-md:pb-[80px]">
      <div className="container-x flex gap-[0px] max-lg:flex-col max-lg:gap-[50px]">
        <Reveal delay={0.2} className="relative h-[520px] shrink-0 overflow-hidden rounded-[10px] max-lg:!w-full max-md:h-[360px]" style={{ width: imageWidth }}>
          <Img src={image} alt="" eager className="absolute inset-0 h-full w-full object-cover" />
        </Reveal>
        <Reveal
          delay={0.4}
          className={cx("flex flex-1 flex-col gap-[30px] pl-[50px] max-lg:pl-0", bottom ? "justify-end" : "justify-center")}
        >
          <h1 className="t-h1-sm text-brand capitalize">{title}</h1>
          <p className="t-body max-w-[600px]">{text}</p>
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
    <span className={cx("inline-flex items-center rounded-[40px] bg-cream px-[14px] py-[8px] text-[14px] leading-[14px] font-medium text-brand capitalize", className)}>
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
          <Reveal delay={0.6} className="w-[850px] max-w-full pl-[50px] max-lg:pl-0">
            <AdmissionForm subjects={subjects} programs={programs} submitLabel={submitLabel} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
