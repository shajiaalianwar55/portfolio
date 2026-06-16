"use client";

import { useActionState } from "react";
import { signIn } from "@/lib/actions/admin";

export default function LoginPage() {
  const [state, formAction, pending] = useActionState(
    async (_state: { error?: string } | null, formData: FormData) => signIn(formData),
    null
  );
  return (
    <main className="admin-login">
      <form action={formAction} className="admin-card admin-login-form">
        <h2>Admin Login</h2>
        <input name="email" type="email" placeholder="Email" required />
        <input name="password" type="password" placeholder="Password" required />
        {state?.error && <p>{state.error}</p>}
        <button disabled={pending}>{pending ? "Signing in..." : "Sign in"}</button>
      </form>
    </main>
  );
}
