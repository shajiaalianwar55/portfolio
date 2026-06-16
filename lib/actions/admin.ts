"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getEntrySchema, normalizeEntryData, portfolioViewSchema, profileSchema, sectionSchema } from "@/lib/schemas";
import { slugify } from "@/lib/utils";

async function requireAuth() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) redirect("/admin/login");
  return supabase;
}

function revalidateAll() {
  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/admin/profile");
  revalidatePath("/admin/sections");
  revalidatePath("/admin/views");
}

export async function signIn(formData: FormData) {
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: String(formData.get("email") ?? ""),
    password: String(formData.get("password") ?? ""),
  });
  if (error) return { error: error.message };
  redirect("/admin");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

export async function updateProfile(formData: FormData) {
  const supabase = await requireAuth();
  const parsed = profileSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: "Invalid profile input." };
  const { data: current } = await supabase.from("profile").select("id").limit(1).maybeSingle();
  const payload = { ...parsed.data, updated_at: new Date().toISOString() };
  const { error } = current
    ? await supabase.from("profile").update(payload).eq("id", current.id)
    : await supabase.from("profile").insert(payload);
  if (error) return { error: error.message };
  revalidateAll();
  return { success: true };
}

export async function createSection(formData: FormData) {
  const supabase = await requireAuth();
  const title = String(formData.get("title") ?? "");
  const type = String(formData.get("type") ?? "custom");
  const slug = String(formData.get("slug") ?? "") || slugify(title);
  const parsed = sectionSchema.safeParse({ title, type, slug });
  if (!parsed.success) return { error: "Invalid section input." };
  const { data: max } = await supabase.from("sections").select("sort_order").order("sort_order", { ascending: false }).limit(1);
  const { error } = await supabase.from("sections").insert({ ...parsed.data, is_active: true, sort_order: (max?.[0]?.sort_order ?? 0) + 1 });
  if (error) return { error: error.message };
  revalidateAll();
  return { success: true };
}

export async function updateSection(sectionId: string, formData: FormData) {
  const supabase = await requireAuth();
  const title = String(formData.get("title") ?? "");
  const slug = String(formData.get("slug") ?? "");
  const type = String(formData.get("type") ?? "custom");
  const parsed = sectionSchema.safeParse({ title, slug, type });
  if (!parsed.success) return { error: "Invalid section input." };
  const { error } = await supabase.from("sections").update({ title, slug }).eq("id", sectionId);
  if (error) return { error: error.message };
  revalidateAll();
  return { success: true };
}

export async function deleteSection(sectionId: string): Promise<void> {
  const supabase = await requireAuth();
  const { error } = await supabase.from("sections").delete().eq("id", sectionId);
  if (error) throw new Error(error.message);
  revalidateAll();
}

export async function toggleSectionActive(sectionId: string, isActive: boolean): Promise<void> {
  const supabase = await requireAuth();
  const { error } = await supabase.from("sections").update({ is_active: isActive }).eq("id", sectionId);
  if (error) throw new Error(error.message);
  revalidateAll();
}

export async function moveSection(sectionId: string, direction: "up" | "down"): Promise<void> {
  const supabase = await requireAuth();
  const { data } = await supabase.from("sections").select("*").order("sort_order");
  if (!data) return;
  const i = data.findIndex((s) => s.id === sectionId);
  const j = direction === "up" ? i - 1 : i + 1;
  if (i < 0 || j < 0 || j >= data.length) return;
  const a = data[i];
  const b = data[j];
  await supabase.from("sections").update({ sort_order: b.sort_order }).eq("id", a.id);
  await supabase.from("sections").update({ sort_order: a.sort_order }).eq("id", b.id);
  revalidateAll();
}

export async function createEntry(sectionId: string, sectionType: string, formData: FormData) {
  const supabase = await requireAuth();
  const parsed = getEntrySchema(sectionType).safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: "Invalid entry input." };
  const { data: max } = await supabase.from("entries").select("sort_order").eq("section_id", sectionId).order("sort_order", { ascending: false }).limit(1);
  const payload = normalizeEntryData(sectionType, parsed.data);
  const { error } = await supabase.from("entries").insert({ section_id: sectionId, data: payload, sort_order: (max?.[0]?.sort_order ?? 0) + 1 });
  if (error) return { error: error.message };
  revalidateAll();
  revalidatePath(`/admin/sections/${sectionId}`);
  return { success: true };
}

export async function updateEntry(entryId: string, sectionId: string, sectionType: string, formData: FormData) {
  const supabase = await requireAuth();
  const parsed = getEntrySchema(sectionType).safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: "Invalid entry input." };
  const payload = normalizeEntryData(sectionType, parsed.data);
  const { error } = await supabase.from("entries").update({ data: payload }).eq("id", entryId);
  if (error) return { error: error.message };
  revalidateAll();
  revalidatePath(`/admin/sections/${sectionId}`);
  return { success: true };
}

export async function deleteEntry(entryId: string, sectionId: string): Promise<void> {
  const supabase = await requireAuth();
  const { error } = await supabase.from("entries").delete().eq("id", entryId);
  if (error) throw new Error(error.message);
  revalidateAll();
  revalidatePath(`/admin/sections/${sectionId}`);
}

export async function moveEntry(entryId: string, sectionId: string, direction: "up" | "down"): Promise<void> {
  const supabase = await requireAuth();
  const { data } = await supabase.from("entries").select("*").eq("section_id", sectionId).order("sort_order");
  if (!data) return;
  const i = data.findIndex((e) => e.id === entryId);
  const j = direction === "up" ? i - 1 : i + 1;
  if (i < 0 || j < 0 || j >= data.length) return;
  const a = data[i];
  const b = data[j];
  await supabase.from("entries").update({ sort_order: b.sort_order }).eq("id", a.id);
  await supabase.from("entries").update({ sort_order: a.sort_order }).eq("id", b.id);
  revalidatePath(`/admin/sections/${sectionId}`);
  revalidateAll();
}

export async function createPortfolioView(formData: FormData) {
  const supabase = await requireAuth();
  const section_ids = formData.getAll("section_ids").map(String);
  const parsed = portfolioViewSchema.safeParse({ name: formData.get("name"), slug: formData.get("slug"), section_ids });
  if (!parsed.success) return { error: "Invalid view input." };
  const { data: view, error } = await supabase.from("portfolio_views").insert({ name: parsed.data.name, slug: parsed.data.slug }).select("id").single();
  if (error || !view) return { error: error?.message ?? "Could not create view." };
  const rows = parsed.data.section_ids.map((section_id, idx) => ({ view_id: view.id, section_id, sort_order: idx + 1 }));
  await supabase.from("portfolio_view_sections").insert(rows);
  revalidateAll();
  return { success: true };
}

export async function updatePortfolioView(viewId: string, formData: FormData) {
  const supabase = await requireAuth();
  const section_ids = formData.getAll("section_ids").map(String);
  const parsed = portfolioViewSchema.safeParse({ name: formData.get("name"), slug: formData.get("slug"), section_ids });
  if (!parsed.success) return { error: "Invalid view input." };
  const { error } = await supabase.from("portfolio_views").update({ name: parsed.data.name, slug: parsed.data.slug }).eq("id", viewId);
  if (error) return { error: error.message };
  await supabase.from("portfolio_view_sections").delete().eq("view_id", viewId);
  const rows = parsed.data.section_ids.map((section_id, idx) => ({ view_id: viewId, section_id, sort_order: idx + 1 }));
  await supabase.from("portfolio_view_sections").insert(rows);
  revalidateAll();
  return { success: true };
}

export async function deletePortfolioView(viewId: string): Promise<void> {
  const supabase = await requireAuth();
  const { error } = await supabase.from("portfolio_views").delete().eq("id", viewId);
  if (error) throw new Error(error.message);
  revalidateAll();
}
