import Link from "next/link";
import { signOut } from "@/lib/actions/admin";

export function AdminSidebar() {
  return (
    <aside className="admin-sidebar">
      <h3 style={{ marginTop: 0 }}>Admin</h3>
      <nav style={{ display: "grid", gap: 4 }}>
        <Link href="/admin">Dashboard</Link>
        <Link href="/admin/profile">Profile</Link>
        <Link href="/admin/sections">Sections</Link>
        <Link href="/admin/views">Portfolio Views</Link>
        <Link href="/" target="_blank">
          View site
        </Link>
      </nav>
      <form action={signOut} style={{ marginTop: 16 }}>
        <button type="submit">Sign out</button>
      </form>
    </aside>
  );
}
