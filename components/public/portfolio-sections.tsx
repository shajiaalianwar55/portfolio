import Link from "next/link";
import type { ReactNode } from "react";
import { FadeIn, StaggerItem } from "@/components/public/scroll-reveal";
import { formatMonthYear, formatMonthYearRange } from "@/lib/utils";

function EntryCard({
  title,
  subtitleLines,
  rightCell,
  timelineLabel,
  description,
  links,
}: {
  title: string;
  subtitleLines?: string[];
  rightCell?: string;
  timelineLabel?: string;
  description: string;
  links?: { href: string; label: string }[];
}) {
  return (
    <article className="entry-article">
      <div className="timeline-rail">
        <div className="timeline-line" />
        <div className="timeline-node" />
        <div className="timeline-date">{timelineLabel || "Timeline"}</div>
      </div>
      <div className="card-surface">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: rightCell ? "1fr 160px" : "1fr",
            gap: 12,
          }}
        >
          <div>
            <h3 style={{ margin: 0 }}>{title}</h3>
            {!!subtitleLines?.length && (
              <div style={{ marginTop: 6, display: "grid", gap: 4 }}>
                {subtitleLines.map((line) => (
                  <div key={line} className="entry-subtitle">
                    {line}
                  </div>
                ))}
              </div>
            )}
          </div>
          {rightCell && (
            <div className="entry-right-cell">
              <div className="entry-right-label">Position</div>
              <div className="entry-right-value">{rightCell}</div>
            </div>
          )}
        </div>
        <p className="entry-description">{description}</p>
        {!!links?.length && (
          <div className="entry-links">
            {links.map((l) => (
              <Link key={l.href} href={l.href} target="_blank" className="entry-link">
                {l.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

function csv(arr?: unknown) {
  return Array.isArray(arr) ? arr.join(", ") : "";
}

function renderEntry(
  type: string,
  entry: { id: string; data: Record<string, unknown> },
  index: number
) {
  const d = entry.data;
  let card: ReactNode;

  if (type === "hackathon") {
    card = (
      <EntryCard
        title={String(d.hackathon ?? "Hackathon")}
        subtitleLines={[
          d.hosted_by ? `Hosted by ${String(d.hosted_by)}` : "",
          d.result ? String(d.result) : "",
        ].filter(Boolean)}
        rightCell={d.position ? String(d.position) : undefined}
        timelineLabel={
          d.date_month && d.date_year
            ? formatMonthYear(Number(d.date_month), Number(d.date_year))
            : ""
        }
        description={String(d.description ?? "")}
      />
    );
  } else if (type === "internship") {
    card = (
      <EntryCard
        title={String(d.company ?? "Internship")}
        subtitleLines={[String(d.role ?? "")].filter(Boolean)}
        timelineLabel={formatMonthYearRange(
          Number(d.start_month) || undefined,
          Number(d.start_year) || undefined,
          Number(d.end_month) || undefined,
          Number(d.end_year) || undefined
        )}
        description={String(d.description ?? "")}
        links={d.link ? [{ href: String(d.link), label: "Learn more" }] : undefined}
      />
    );
  } else if (type === "research") {
    card = (
      <EntryCard
        title={String(d.title ?? "Research")}
        subtitleLines={[
          String(d.institution ?? ""),
          d.supervisor ? `Supervisor: ${String(d.supervisor)}` : "",
        ].filter(Boolean)}
        timelineLabel={formatMonthYearRange(
          Number(d.start_month) || undefined,
          Number(d.start_year) || undefined,
          Number(d.end_month) || undefined,
          Number(d.end_year) || undefined
        )}
        description={String(d.description ?? "")}
        links={
          d.publication_url
            ? [{ href: String(d.publication_url), label: "Publication" }]
            : undefined
        }
      />
    );
  } else if (type === "project") {
    card = (
      <EntryCard
        title={String(d.title ?? "Project")}
        subtitleLines={[[csv(d.tags), csv(d.tech_stack)].filter(Boolean).join(" · ")].filter(
          Boolean
        )}
        timelineLabel={
          d.date_month && d.date_year
            ? formatMonthYear(Number(d.date_month), Number(d.date_year))
            : ""
        }
        description={String(d.description ?? "")}
        links={
          [
            d.demo_url ? { href: String(d.demo_url), label: "Demo" } : null,
            d.github_url ? { href: String(d.github_url), label: "GitHub" } : null,
          ].filter(Boolean) as { href: string; label: string }[]
        }
      />
    );
  } else {
    card = (
      <EntryCard
        title={String(d.title ?? "Entry")}
        subtitleLines={[String(d.subtitle ?? "")].filter(Boolean)}
        timelineLabel={
          d.date_month && d.date_year
            ? formatMonthYear(Number(d.date_month), Number(d.date_year))
            : ""
        }
        description={String(d.description ?? "")}
        links={d.link ? [{ href: String(d.link), label: "Learn more" }] : undefined}
      />
    );
  }

  return (
    <StaggerItem key={entry.id} index={index}>
      {card}
    </StaggerItem>
  );
}

export function PortfolioSections({
  sections,
}: {
  sections: Array<{
    id: string;
    slug: string;
    title: string;
    type: string;
    entries: Array<{ id: string; data: Record<string, unknown> }>;
  }>;
}) {
  return (
    <div className="container" style={{ padding: "40px 20px 56px" }}>
      {sections.map((s) => (
        <section key={s.id} id={s.slug} className="section-block">
          <FadeIn>
            <h2 className="section-title">{s.title}</h2>
          </FadeIn>
          <div className="entry-grid">
            {s.entries.length ? (
              s.entries.map((e, i) => renderEntry(s.type, e, i))
            ) : (
              <p style={{ color: "var(--muted)" }}>No entries yet.</p>
            )}
          </div>
        </section>
      ))}
    </div>
  );
}
