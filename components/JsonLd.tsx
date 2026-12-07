import { jsonLdHtml } from "@/lib/seo";

/** One <script type="application/ld+json"> per structured-data object. */
export function JsonLd({ data }: { data: unknown | unknown[] }) {
  const list = Array.isArray(data) ? data : [data];
  return (
    <>
      {list.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(d)} />
      ))}
    </>
  );
}
