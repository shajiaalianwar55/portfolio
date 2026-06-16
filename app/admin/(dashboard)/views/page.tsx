import Link from "next/link";
import { CopyLinkButton } from "@/components/admin/copy-link-button";
import { PortfolioViewForm } from "@/components/admin/portfolio-view-form";
import { deletePortfolioView } from "@/lib/actions/admin";
import { getPortfolioViewSectionIds, getPortfolioViews, getSections } from "@/lib/data/portfolio";
import { getSiteUrl } from "@/lib/utils";

export default async function ViewsPage() {
  const [sections, views] = await Promise.all([getSections(true), getPortfolioViews()]);
  const siteUrl = getSiteUrl();
  const withSections = await Promise.all(views.map(async (v) => ({ ...v, sectionIds: await getPortfolioViewSectionIds(v.id) })));
  return (
    <div>
      <h1>Portfolio Views</h1>
      <PortfolioViewForm sections={sections} />
      <div style={{ display: "grid", gap: 12, marginTop: 16 }}>
        {withSections.map((v) => (
          <div key={v.id} className="admin-card">
            <h3>{v.name}</h3>
            <p>{siteUrl}/p/{v.slug}</p>
            <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
              <CopyLinkButton url={`${siteUrl}/p/${v.slug}`} />
              <Link href={`/p/${v.slug}`} target="_blank">Preview</Link>
              <form action={deletePortfolioView.bind(null, v.id)}><button>Delete</button></form>
            </div>
            <PortfolioViewForm
              sections={sections}
              initial={{ id: v.id, name: v.name, slug: v.slug, sectionIds: v.sectionIds }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
