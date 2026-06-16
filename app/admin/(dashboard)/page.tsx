import { getPortfolioViews, getSections } from "@/lib/data/portfolio";

export default async function AdminPage() {
  const [sections, views] = await Promise.all([getSections(true), getPortfolioViews()]);
  return (
    <div>
      <h1>Dashboard</h1>
      <p>Active sections: {sections.filter((s) => s.is_active).length}</p>
      <p>Total sections: {sections.length}</p>
      <p>Shareable views: {views.length}</p>
    </div>
  );
}
