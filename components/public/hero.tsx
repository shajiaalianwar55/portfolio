import { ContactPillLink } from "@/components/public/contact-pill";
import { CopyEmailButton } from "@/components/public/copy-email-button";
import { FadeInOnLoad } from "@/components/public/scroll-reveal";
import type { Profile } from "@/lib/types";

export function Hero({ profile }: { profile: Profile | null }) {
  return (
    <section className="hero-section page-glow">
      <div className="container">
        <FadeInOnLoad>
          <h1 className="hero-title">{profile?.full_name ?? "Portfolio"}</h1>
        </FadeInOnLoad>
        {profile?.headline && (
          <FadeInOnLoad delay={0.1}>
            <p className="hero-headline">{profile.headline}</p>
          </FadeInOnLoad>
        )}
        {profile?.bio && (
          <FadeInOnLoad delay={0.18}>
            <p className="hero-bio">{profile.bio}</p>
          </FadeInOnLoad>
        )}
        <FadeInOnLoad delay={0.26}>
          <div className="hero-actions">
            {profile?.email && <CopyEmailButton email={profile.email} />}
            {profile?.linkedin_url && (
              <ContactPillLink href={profile.linkedin_url} target="_blank">
                LinkedIn
              </ContactPillLink>
            )}
            {profile?.github_url && (
              <ContactPillLink href={profile.github_url} target="_blank">
                GitHub
              </ContactPillLink>
            )}
            {profile?.resume_url && (
              <ContactPillLink href={profile.resume_url} target="_blank">
                Resume
              </ContactPillLink>
            )}
          </div>
        </FadeInOnLoad>
      </div>
    </section>
  );
}
