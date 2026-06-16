import { createClient } from "@/lib/supabase/server";
import type { Entry, Profile, Section } from "@/lib/types";

export async function getProfile(): Promise<Profile | null> {
  const supabase = await createClient();
  const { data } = await supabase.from("profile").select("*").limit(1).maybeSingle();
  return data;
}

export async function getSections(includeInactive = false): Promise<Section[]> {
  const supabase = await createClient();
  let q = supabase.from("sections").select("*").order("sort_order");
  if (!includeInactive) q = q.eq("is_active", true);
  const { data } = await q;
  return data ?? [];
}

export async function getSectionById(id: string): Promise<Section | null> {
  const supabase = await createClient();
  const { data } = await supabase.from("sections").select("*").eq("id", id).maybeSingle();
  return data;
}

export async function getEntriesForSection(sectionId: string): Promise<Entry[]> {
  const supabase = await createClient();
  const { data } = await supabase.from("entries").select("*").eq("section_id", sectionId).order("sort_order");
  return data ?? [];
}

export async function getSectionsWithEntries(ids?: string[]) {
  const sections = await getSections();
  const useSections = ids ? sections.filter((s) => ids.includes(s.id)) : sections;
  const rows = await Promise.all(useSections.map(async (s) => ({ ...s, entries: await getEntriesForSection(s.id) })));
  if (ids) rows.sort((a, b) => ids.indexOf(a.id) - ids.indexOf(b.id));
  return rows;
}

export async function getPortfolioViews() {
  const supabase = await createClient();
  const { data } = await supabase.from("portfolio_views").select("*").order("created_at", { ascending: false });
  return data ?? [];
}

export async function getPortfolioViewSectionIds(viewId: string): Promise<string[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("portfolio_view_sections")
    .select("section_id")
    .eq("view_id", viewId)
    .order("sort_order");
  return (data ?? []).map((x) => x.section_id);
}

export async function getPortfolioViewBySlug(slug: string) {
  const supabase = await createClient();
  const { data: view } = await supabase.from("portfolio_views").select("*").eq("slug", slug).maybeSingle();
  if (!view) return null;
  const { data: links } = await supabase
    .from("portfolio_view_sections")
    .select("section_id")
    .eq("view_id", view.id)
    .order("sort_order");
  const ids = (links ?? []).map((x) => x.section_id);
  const sections = (await getSectionsWithEntries(ids)).filter((s) => s.is_active);
  return { ...view, sections };
}
