import { Hero } from "@/components/public/hero";
import { PortfolioSections } from "@/components/public/portfolio-sections";
import { SmoothScroll } from "@/components/public/smooth-scroll";
import { getProfile, getSectionsWithEntries } from "@/lib/data/portfolio";

export default async function HomePage() {
  const [profile, sections] = await Promise.all([getProfile(), getSectionsWithEntries()]);

  return (
    <SmoothScroll>
      <main className="page-glow">
        <Hero profile={profile} />
        <PortfolioSections sections={sections} />
        <footer className="public-footer">
          © {new Date().getFullYear()} {profile?.full_name ?? "Shajia Ali Anwar"}
        </footer>
      </main>
    </SmoothScroll>
  );
}
