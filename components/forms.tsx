import type { ReactNode } from "react";
import { ArrowButton, cx } from "./ui";
import { Chevron } from "./icons";

function Field({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  return (
    <label className={cx("flex min-w-0 flex-1 flex-col gap-[20px] max-md:gap-[16px]", className)}>
      <span className="text-[18px] leading-[18px] font-medium text-brand">{label}</span>
      {children}
    </label>
  );
}

const underline = "relative after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-line";

export function TextField({ label, name, placeholder, type = "text" }: { label: string; name: string; placeholder: string; type?: string }) {
  return (
    <Field label={label}>
      <div className={cx("flex items-center pb-[14px]", underline)}>
        <input name={name} type={type} placeholder={placeholder} className="h-[27px] w-full bg-transparent text-[16px] leading-[27.2px] text-brand" />
      </div>
    </Field>
  );
}

export function SelectField({ label, name, options }: { label: string; name: string; options: string[] }) {
  return (
    <Field label={label}>
      <div className={cx("relative", underline)}>
        <select name={name} className="h-[31px] w-full cursor-pointer pb-[14px] text-[14px] text-brand">
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
        <Chevron className="pointer-events-none absolute top-0 right-0 size-[16px] text-brand" />
      </div>
    </Field>
  );
}

export function TextAreaField({ label, name, placeholder }: { label: string; name: string; placeholder: string }) {
  return (
    <Field label={label}>
      <div className={cx("flex", underline)}>
        <textarea name={name} placeholder={placeholder} className="h-[150px] w-full resize-none max-xl:h-[120px] max-md:h-[100px] bg-transparent pb-[14px] text-[16px] text-brand" />
      </div>
    </Field>
  );
}

export function Checkbox({ label }: { label: string }) {
  return (
    <label className="flex cursor-pointer items-center gap-[10px]">
      <input type="checkbox" className="hairline size-[20px] shrink-0 cursor-pointer appearance-none rounded-[4px] bg-white checked:bg-brand" style={{ border: "1px solid #6f3533" }} />
      <span className="t-body">{label}</span>
    </label>
  );
}

/** Admission / contact form (same fields everywhere it appears). */
export function AdmissionForm({
  subjects,
  programs,
  submitLabel,
  card = true,
  withConsent = false,
  submitVariant = "submit",
  submitFullOnPhone = false,
}: {
  subjects: string[];
  programs: string[];
  submitLabel: string;
  card?: boolean;
  withConsent?: boolean;
  submitVariant?: "submit" | "secondary";
  /** Stretch the submit button to the full width on phones (contact page). */
  submitFullOnPhone?: boolean;
}) {
  return (
    <form
      action="#"
      className={cx("flex w-full flex-col gap-[40px] bg-white max-md:gap-[20px]", card && "rounded-[10px] p-[40px] max-xl:p-[28px] max-md:p-[20px]")}
    >
      <div className="flex gap-[20px] max-md:flex-col">
        <TextField label="First Name" name="first-name" placeholder="Jane Smith" />
        <TextField label="Last Name" name="last-name" placeholder="Dalton" />
      </div>
      <div className="flex gap-[20px] max-md:flex-col">
        <TextField label="Email Address" name="email" type="email" placeholder="example@gmail.com" />
        <TextField label="Phone Number" name="phone" type="tel" placeholder="+489 1234 567 890" />
      </div>
      <div className="flex gap-[20px] max-md:flex-col">
        <SelectField label="Subject" name="subject" options={subjects} />
        <SelectField label="Program Of Interest" name="program" options={programs} />
      </div>
      <div className={cx("flex flex-col gap-[20px]", withConsent && "max-md:gap-[16px]")}>
        <TextAreaField label="Massage" name="message" placeholder="Tell us how we can help you..." />
        {withConsent && <Checkbox label="Save my name, email, and website in this browser for the next time I comment" />}
      </div>
      <div>
        <ArrowButton
          label={submitLabel}
          variant={submitVariant}
          type="submit"
          className={submitFullOnPhone ? "max-md:w-full max-md:justify-center" : undefined}
        />
      </div>
    </form>
  );
}
