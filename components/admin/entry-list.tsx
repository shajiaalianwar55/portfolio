"use client";

import { useState } from "react";
import { deleteEntry, moveEntry } from "@/lib/actions/admin";
import { EntryForm } from "@/components/admin/entry-form";
import type { Entry, SectionType } from "@/lib/types";

export function EntryList({ sectionId, sectionType, entries }: { sectionId: string; sectionType: SectionType; entries: Entry[] }) {
  const [editing, setEditing] = useState<string | null>(null);
  const [showAdd, setShowAdd] = useState(entries.length === 0);
  return (
    <div style={{ display: "grid", gap: 10 }}>
      <button type="button" onClick={() => setShowAdd((v) => !v)}>Add entry</button>
      {showAdd && <EntryForm sectionId={sectionId} sectionType={sectionType} />}
      {entries.map((e, idx) => (
        <div key={e.id} className="admin-card">
          {editing === e.id ? (
            <EntryForm sectionId={sectionId} sectionType={sectionType} entry={e} />
          ) : (
            <>
              <strong>{String(e.data.title ?? e.data.company ?? e.data.hackathon ?? "Entry")}</strong>
              <p>{String(e.data.description ?? "")}</p>
            </>
          )}
          <div style={{ display: "flex", gap: 8 }}>
            <form action={moveEntry.bind(null, e.id, sectionId, "up")}><button disabled={idx === 0}>Up</button></form>
            <form action={moveEntry.bind(null, e.id, sectionId, "down")}><button disabled={idx === entries.length - 1}>Down</button></form>
            <button type="button" onClick={() => setEditing(editing === e.id ? null : e.id)}>Edit</button>
            <form action={deleteEntry.bind(null, e.id, sectionId)}><button>Delete</button></form>
          </div>
        </div>
      ))}
    </div>
  );
}
