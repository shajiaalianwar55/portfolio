"use client";

import { useActionState, useState } from "react";
import { createEntry, updateEntry } from "@/lib/actions/admin";
import type { Entry, SectionType } from "@/lib/types";

function LabeledInput({
  label,
  name,
  defaultValue,
  placeholder,
  required,
  disabled,
}: {
  label: string;
  name: string;
  defaultValue?: string;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
}) {
  return (
    <label style={{ display: "grid", gap: 4 }}>
      <span style={{ fontSize: 12, color: "var(--muted)" }}>{label}</span>
      <input
        name={name}
        defaultValue={defaultValue}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
      />
    </label>
  );
}

function MonthYear({
  prefix,
  defaults,
  disabled,
}: {
  prefix: string;
  defaults?: Record<string, unknown>;
  disabled?: boolean;
}) {
  return (
    <div style={{ display: "flex", gap: 8 }}>
      <LabeledInput
        label={`${prefix[0].toUpperCase()}${prefix.slice(1)} month`}
        name={`${prefix}_month`}
        defaultValue={String(defaults?.[`${prefix}_month`] ?? "")}
        placeholder={`${prefix} month`}
        disabled={disabled}
      />
      <LabeledInput
        label={`${prefix[0].toUpperCase()}${prefix.slice(1)} year`}
        name={`${prefix}_year`}
        defaultValue={String(defaults?.[`${prefix}_year`] ?? "")}
        placeholder={`${prefix} year`}
        disabled={disabled}
      />
    </div>
  );
}

function Fields({ type, defaults }: { type: SectionType; defaults?: Record<string, unknown> }) {
  const [ongoing, setOngoing] = useState(!defaults?.end_month && !defaults?.end_year);
  if (type === "hackathon")
    return (
      <>
        <LabeledInput
          label="Hackathon"
          name="hackathon"
          defaultValue={String(defaults?.hackathon ?? "")}
          required
        />
        <LabeledInput
          label="Position (optional)"
          name="position"
          defaultValue={String(defaults?.position ?? "")}
        />
        <LabeledInput
          label="Hosted by"
          name="hosted_by"
          defaultValue={String(defaults?.hosted_by ?? "")}
          required
        />
        <MonthYear prefix="date" defaults={defaults} />
        <LabeledInput
          label="Result achieved (optional)"
          name="result"
          defaultValue={String(defaults?.result ?? "")}
        />
        <label style={{ display: "grid", gap: 4 }}>
          <span style={{ fontSize: 12, color: "var(--muted)" }}>Description</span>
          <textarea
            name="description"
            defaultValue={String(defaults?.description ?? "")}
            required
          />
        </label>
      </>
    );
  if (type === "internship")
    return (
      <>
        <LabeledInput
          label="Company"
          name="company"
          defaultValue={String(defaults?.company ?? "")}
          required
        />
        <LabeledInput
          label="Role"
          name="role"
          defaultValue={String(defaults?.role ?? "")}
          required
        />
        <LabeledInput
          label="Location (optional)"
          name="location"
          defaultValue={String(defaults?.location ?? "")}
        />
        <MonthYear prefix="start" defaults={defaults} />
        <label>
          <input
            type="checkbox"
            checked={ongoing}
            onChange={(e) => setOngoing(e.target.checked)}
          />{" "}
          Ongoing
        </label>
        <MonthYear prefix="end" defaults={defaults} disabled={ongoing} />
        <LabeledInput
          label="Skills (comma-separated)"
          name="skills"
          defaultValue={
            Array.isArray(defaults?.skills)
              ? (defaults?.skills as string[]).join(", ")
              : ""
          }
        />
        <LabeledInput
          label="Link (optional)"
          name="link"
          defaultValue={String(defaults?.link ?? "")}
        />
        <label style={{ display: "grid", gap: 4 }}>
          <span style={{ fontSize: 12, color: "var(--muted)" }}>Description</span>
          <textarea
            name="description"
            defaultValue={String(defaults?.description ?? "")}
            required
          />
        </label>
      </>
    );
  if (type === "research")
    return (
      <>
        <LabeledInput
          label="Title"
          name="title"
          defaultValue={String(defaults?.title ?? "")}
          required
        />
        <LabeledInput
          label="Institution"
          name="institution"
          defaultValue={String(defaults?.institution ?? "")}
          required
        />
        <LabeledInput
          label="Supervisor (optional)"
          name="supervisor"
          defaultValue={String(defaults?.supervisor ?? "")}
        />
        <MonthYear prefix="start" defaults={defaults} />
        <label>
          <input
            type="checkbox"
            checked={ongoing}
            onChange={(e) => setOngoing(e.target.checked)}
          />{" "}
          Ongoing
        </label>
        <MonthYear prefix="end" defaults={defaults} disabled={ongoing} />
        <LabeledInput
          label="Publication URL (optional)"
          name="publication_url"
          defaultValue={String(defaults?.publication_url ?? "")}
        />
        <label style={{ display: "grid", gap: 4 }}>
          <span style={{ fontSize: 12, color: "var(--muted)" }}>Description</span>
          <textarea
            name="description"
            defaultValue={String(defaults?.description ?? "")}
            required
          />
        </label>
      </>
    );
  if (type === "project")
    return (
      <>
        <LabeledInput
          label="Title"
          name="title"
          defaultValue={String(defaults?.title ?? "")}
          required
        />
        <LabeledInput
          label="Tags (comma-separated)"
          name="tags"
          defaultValue={
            Array.isArray(defaults?.tags) ? (defaults?.tags as string[]).join(", ") : ""
          }
        />
        <MonthYear prefix="date" defaults={defaults} />
        <LabeledInput
          label="Tech stack (comma-separated)"
          name="tech_stack"
          defaultValue={
            Array.isArray(defaults?.tech_stack)
              ? (defaults?.tech_stack as string[]).join(", ")
              : ""
          }
        />
        <LabeledInput
          label="Demo URL (optional)"
          name="demo_url"
          defaultValue={String(defaults?.demo_url ?? "")}
        />
        <LabeledInput
          label="GitHub URL (optional)"
          name="github_url"
          defaultValue={String(defaults?.github_url ?? "")}
        />
        <label style={{ display: "grid", gap: 4 }}>
          <span style={{ fontSize: 12, color: "var(--muted)" }}>Description</span>
          <textarea
            name="description"
            defaultValue={String(defaults?.description ?? "")}
            required
          />
        </label>
      </>
    );
  return (
    <>
      <LabeledInput
        label="Title"
        name="title"
        defaultValue={String(defaults?.title ?? "")}
        required
      />
      <LabeledInput
        label="Subtitle (optional)"
        name="subtitle"
        defaultValue={String(defaults?.subtitle ?? "")}
      />
      <MonthYear prefix="date" defaults={defaults} />
      <LabeledInput
        label="Link (optional)"
        name="link"
        defaultValue={String(defaults?.link ?? "")}
      />
      <label style={{ display: "grid", gap: 4 }}>
        <span style={{ fontSize: 12, color: "var(--muted)" }}>Description</span>
        <textarea
          name="description"
          defaultValue={String(defaults?.description ?? "")}
          required
        />
      </label>
    </>
  );
}

export function EntryForm({ sectionId, sectionType, entry }: { sectionId: string; sectionType: SectionType; entry?: Entry }) {
  const action = entry ? updateEntry.bind(null, entry.id, sectionId, sectionType) : createEntry.bind(null, sectionId, sectionType);
  const [state, formAction, pending] = useActionState(async (_state: { error?: string; success?: boolean } | null, formData: FormData) => action(formData), null);
  return (
    <form action={formAction} className="admin-card" style={{ display: "grid", gap: 8 }}>
      <Fields type={sectionType} defaults={entry?.data} />
      {state?.error && <p>{state.error}</p>}
      <button type="submit" disabled={pending}>{entry ? "Update entry" : "Add entry"}</button>
    </form>
  );
}
