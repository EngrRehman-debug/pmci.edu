import { getPage, getSite } from "@/lib/content";
import ErrorScreen from "@/components/ErrorScreen";
import { ArrowButton } from "@/components/ui";

const SUGGEST = ["School of Medicine", "School of Dentistry", "Fee Structure", "Merit Calculator", "Faculty", "Hostels"];

export default async function NotFound() {
  const [page, site] = await Promise.all([getPage("notFound"), getSite()]);
  const children = site.nav.links.flatMap((l) => l.children ?? []);
  const links = SUGGEST.map((label) => children.find((c) => c.label === label)).filter((l): l is { label: string; href: string } => !!l);
  return (
    <ErrorScreen
      code="404"
      label="Error 404"
      title="Page not found"
      text={page.text}
      links={links}
      actions={
        <>
          <ArrowButton href={page.button.href} label={page.button.label} variant="accent" />
          <ArrowButton href="/contact" label="Contact us" variant="outline" />
        </>
      }
    />
  );
}
