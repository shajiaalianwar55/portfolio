import { notFound } from "next/navigation";
import { EntryList } from "@/components/admin/entry-list";
import { getEntriesForSection, getSectionById } from "@/lib/data/portfolio";

export default async function SectionDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const section = await getSectionById(id);
  if (!section) notFound();
  const entries = await getEntriesForSection(id);
  return (
    <div>
      <h1>{section.title}</h1>
      <EntryList sectionId={section.id} sectionType={section.type} entries={entries} />
    </div>
  );
}
