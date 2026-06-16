export type SectionType = "hackathon" | "internship" | "research" | "project" | "custom";

export interface Profile {
  id: string;
  full_name: string;
  headline: string | null;
  bio: string | null;
  email: string | null;
  github_url: string | null;
  linkedin_url: string | null;
  resume_url: string | null;
}

export interface Section {
  id: string;
  slug: string;
  title: string;
  type: SectionType;
  sort_order: number;
  is_active: boolean;
}

export interface Entry {
  id: string;
  section_id: string;
  data: Record<string, unknown>;
  sort_order: number;
}

export interface PortfolioView {
  id: string;
  slug: string;
  name: string;
}
