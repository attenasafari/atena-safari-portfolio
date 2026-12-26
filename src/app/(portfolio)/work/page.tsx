import { CaseList } from "@/components/CaseList";
import { PageHeader } from "@/components/PageHeader";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Work — Atena Safari",
  description:
    "Case studies by Atena Safari, Product Design Lead — Achareh customer and expert products, the design system, and 780.IR.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <PageHeader
        title="Selected work"
        description="Case studies across Achareh customer and expert experiences, the design system, and 780.IR."
      />
      <CaseList />
    </>
  );
}
