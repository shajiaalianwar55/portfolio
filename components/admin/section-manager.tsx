"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import type { Section } from "@/lib/types";
import { createSection, deleteSection, moveSection, toggleSectionActive, updateSection } from "@/lib/actions/admin";

export function SectionManager({ sections }: { sections: Section[] }) {
  const [state, formAction, pending] = useActionState(async (_state: { error?: string; success?: boolean } | null, formData: FormData) => createSection(formData), null);
  const [editingId, setEditingId] = useState<string | null>(null);

  return (
    <div style={{ display: "grid", gap: 14 }}>
      <form action={formAction} className="admin-card" style={{ display: "grid", gap: 8 }}>
        <h3>Add section</h3>
        <input name="title" placeholder="Section title" required />
        <select name="type" defaultValue="custom">
          <option value="hackathon">Hackathon</option>
          <option value="internship">Internship</option>
          <option value="research">Research</option>
          <option value="project">Project</option>
          <option value="custom">Custom</option>
        </select>
        <input name="slug" placeholder="slug (optional)" />
        {state?.error && <p>{state.error}</p>}
        <button disabled={pending}>{pending ? "Creating..." : "Add section"}</button>
      </form>

      {sections.map((s, idx) => (
        <div key={s.id} className="admin-card">
          <strong>{s.title}</strong> {!s.is_active && <span>(Hidden)</span>}
          <p style={{ color: "var(--muted)" }}>{s.type} · /{s.slug}</p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <form action={moveSection.bind(null, s.id, "up")}><button disabled={idx === 0}>Up</button></form>
            <form action={moveSection.bind(null, s.id, "down")}><button disabled={idx === sections.length - 1}>Down</button></form>
            <Link href={`/admin/sections/${s.id}`}>Manage entries</Link>
            <form action={toggleSectionActive.bind(null, s.id, !s.is_active)}><button>{s.is_active ? "Hide" : "Show"}</button></form>
            <button onClick={() => setEditingId(editingId === s.id ? null : s.id)}>Edit title</button>
            <form action={deleteSection.bind(null, s.id)}><button>Delete</button></form>
          </div>
          {editingId === s.id && (
            <form
              action={async (formData: FormData) => {
                await updateSection(s.id, formData);
                setEditingId(null);
              }}
              style={{ marginTop: 8, display: "flex", gap: 8 }}
            >
              <input name="title" defaultValue={s.title} required />
              <input name="slug" defaultValue={s.slug} required />
              <input type="hidden" name="type" value={s.type} />
              <button>Save</button>
            </form>
          )}
        </div>
      ))}
    </div>
  );
}
