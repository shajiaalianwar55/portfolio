import { SectionManager } from "@/components/admin/section-manager";
import { getSections } from "@/lib/data/portfolio";

export default async function SectionsPage() {
  const sections = await getSections(true);
  return (
    <div>
      <h1>Sections</h1>
      <SectionManager sections={sections} />
    </div>
  );
}
