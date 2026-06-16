import { z } from "zod";

export const sectionSchema = z.object({
  title: z.string().min(1),
  type: z.enum(["hackathon", "internship", "research", "project", "custom"]),
  slug: z.string().min(1).regex(/^[a-z0-9-]+$/),
});

export const profileSchema = z.object({
  full_name: z.string().min(1),
  headline: z.string().optional(),
  bio: z.string().optional(),
  email: z.string().optional(),
  github_url: z.string().optional(),
  linkedin_url: z.string().optional(),
  resume_url: z.string().optional(),
});

export const portfolioViewSchema = z.object({
  name: z.string().min(1),
  slug: z.string().min(1).regex(/^[a-z0-9-]+$/),
  section_ids: z.array(z.string()).min(1),
});

export function getEntrySchema(type: string) {
  const common = z.object({
    description: z.string().min(1),
  });
  if (type === "hackathon")
    return common.extend({
      hackathon: z.string().min(1),
      position: z.string().optional(),
      hosted_by: z.string().min(1),
      date_month: z.coerce.number().min(1).max(12),
      date_year: z.coerce.number().min(2000).max(2100),
      result: z.string().optional(),
    });
  if (type === "internship")
    return common.extend({
      company: z.string().min(1),
      role: z.string().min(1),
      location: z.string().optional(),
      start_month: z.coerce.number().optional(),
      start_year: z.coerce.number().optional(),
      end_month: z.coerce.number().optional(),
      end_year: z.coerce.number().optional(),
      skills: z.string().optional(),
      link: z.string().optional(),
    });
  if (type === "research")
    return common.extend({
      title: z.string().min(1),
      institution: z.string().min(1),
      supervisor: z.string().optional(),
      start_month: z.coerce.number().optional(),
      start_year: z.coerce.number().optional(),
      end_month: z.coerce.number().optional(),
      end_year: z.coerce.number().optional(),
      publication_url: z.string().optional(),
    });
  if (type === "project")
    return common.extend({
      title: z.string().min(1),
      tags: z.string().optional(),
      date_month: z.coerce.number().optional(),
      date_year: z.coerce.number().optional(),
      tech_stack: z.string().optional(),
      demo_url: z.string().optional(),
      github_url: z.string().optional(),
    });
  return common.extend({
    title: z.string().min(1),
    subtitle: z.string().optional(),
    date_month: z.coerce.number().optional(),
    date_year: z.coerce.number().optional(),
    link: z.string().optional(),
  });
}

export function normalizeEntryData(type: string, raw: Record<string, unknown>) {
  const data = { ...raw } as Record<string, unknown>;
  const numKeys = ["date_month", "date_year", "start_month", "start_year", "end_month", "end_year"];
  numKeys.forEach((k) => {
    if (data[k] === "" || data[k] === undefined) delete data[k];
    else data[k] = Number(data[k]);
  });
  if (type === "internship" && typeof data.skills === "string") {
    data.skills = data.skills.split(",").map((s) => s.trim()).filter(Boolean);
  }
  if (type === "project") {
    if (typeof data.tags === "string") data.tags = data.tags.split(",").map((s) => s.trim()).filter(Boolean);
    if (typeof data.tech_stack === "string") data.tech_stack = data.tech_stack.split(",").map((s) => s.trim()).filter(Boolean);
  }
  return data;
}
