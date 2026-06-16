"use client";

import { useActionState } from "react";
import { updateProfile } from "@/lib/actions/admin";
import type { Profile } from "@/lib/types";

export function ProfileForm({ profile }: { profile: Profile | null }) {
  const [state, formAction, pending] = useActionState(async (_state: { error?: string; success?: boolean } | null, formData: FormData) => updateProfile(formData), null);
  return (
    <form action={formAction} style={{ display: "grid", gap: 10 }}>
      <input name="full_name" defaultValue={profile?.full_name ?? ""} placeholder="Full name" required />
      <input name="headline" defaultValue={profile?.headline ?? ""} placeholder="Headline" />
      <textarea name="bio" defaultValue={profile?.bio ?? ""} placeholder="Bio" />
      <input name="email" defaultValue={profile?.email ?? ""} placeholder="Email" />
      <input name="linkedin_url" defaultValue={profile?.linkedin_url ?? ""} placeholder="LinkedIn URL" />
      <input name="github_url" defaultValue={profile?.github_url ?? ""} placeholder="GitHub URL" />
      <input name="resume_url" defaultValue={profile?.resume_url ?? ""} placeholder="Resume URL" />
      {state?.error && <p>{state.error}</p>}
      <button disabled={pending} type="submit">{pending ? "Saving..." : "Save"}</button>
    </form>
  );
}
