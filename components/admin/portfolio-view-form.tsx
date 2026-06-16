"use client";

import { useActionState } from "react";
import { createPortfolioView, updatePortfolioView } from "@/lib/actions/admin";
import type { Section } from "@/lib/types";

export function PortfolioViewForm({
  sections,
  initial,
}: {
  sections: Section[];
  initial?: { id: string; name: string; slug: string; sectionIds: string[] };
}) {
  const action = initial ? updatePortfolioView.bind(null, initial.id) : createPortfolioView;
  const [state, formAction, pending] = useActionState(async (_state: { error?: string; success?: boolean } | null, formData: FormData) => action(formData), null);
  return (
    <form action={formAction} className="admin-card" style={{ display: "grid", gap: 8 }}>
      <input name="name" defaultValue={initial?.name ?? ""} placeholder="View name" required />
      <input name="slug" defaultValue={initial?.slug ?? ""} placeholder="Slug" required />
      <div style={{ display: "grid", gap: 4 }}>
        {sections.filter((s) => s.is_active).map((s) => (
          <label key={s.id}><input type="checkbox" name="section_ids" value={s.id} defaultChecked={initial?.sectionIds.includes(s.id)} /> {s.title}</label>
        ))}
      </div>
      {state?.error && <p>{state.error}</p>}
      <button disabled={pending}>{pending ? "Saving..." : initial ? "Update view" : "Create view"}</button>
    </form>
  );
}
