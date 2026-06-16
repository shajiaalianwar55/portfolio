import { ProfileForm } from "@/components/admin/profile-form";
import { getProfile } from "@/lib/data/portfolio";

export default async function ProfilePage() {
  const profile = await getProfile();
  return (
    <div style={{ maxWidth: 700 }}>
      <h1>Profile</h1>
      <ProfileForm profile={profile} />
    </div>
  );
}
