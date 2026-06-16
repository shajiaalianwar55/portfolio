import { notFound } from "next/navigation";
import { Hero } from "@/components/public/hero";
import { PortfolioSections } from "@/components/public/portfolio-sections";
import { SmoothScroll } from "@/components/public/smooth-scroll";
import { getPortfolioViewBySlug, getProfile } from "@/lib/data/portfolio";
export default async function PortfolioViewPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [profile, view] = await Promise.all([getProfile(), getPortfolioViewBySlug(slug)]);
  if (!view) notFound();

  return (
    <SmoothScroll>
      <main className="page-glow">
        <Hero profile={profile} />
        <PortfolioSections sections={view.sections} />        <footer className="public-footer">
          © {new Date().getFullYear()} {profile?.full_name ?? "Shajia Ali Anwar"}
        </footer>
      </main>
    </SmoothScroll>
  );
}
