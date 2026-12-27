import { articles, records, resources } from "@/lib/content";

export type SearchItem = {
  type: "Story" | "Record" | "Guide" | "Page";
  title: string;
  meta: string;
  href: string;
  text: string;
  external?: boolean;
};

const pages: SearchItem[] = [
  {
    type: "Page",
    title: "Local reporting",
    meta: "Section",
    href: "/local/",
    text: "Macon-Bibb and Middle Georgia reporting on public money, meetings, policing and schools.",
  },
  {
    type: "Page",
    title: "Accountability",
    meta: "Section",
    href: "/accountability/",
    text: "Investigations into government conduct, public institutions, civil rights and transparency.",
  },
  {
    type: "Page",
    title: "FLOCK Watch",
    meta: "Section",
    href: "/flock-watch/",
    text: "Reporting on Flock Safety cameras, automated license plate readers, contracts and misuse.",
  },
  {
    type: "Page",
    title: "Open Records Library",
    meta: "Section",
    href: "/records/",
    text: "Search and download contracts, audit logs, policies and public records behind our reporting.",
  },
  {
    type: "Page",
    title: "Civic Calendar",
    meta: "Section",
    href: "/civic-calendar/",
    text: "Macon-Bibb commission meetings, board sessions, hearings and public events.",
  },
  {
    type: "Page",
    title: "Citizen Resources",
    meta: "Section",
    href: "/citizen-resources/",
    text: "Guides, templates and tools for open records requests and public meetings.",
  },
  {
    type: "Page",
    title: "Know Your Rights",
    meta: "Guide",
    href: "/know-your-rights/",
    text: "Georgia guide to traffic stops, DUI checkpoints, home visits, arrest, recording and phone searches.",
  },
  {
    type: "Page",
    title: "About The Ocmulgee Free Press",
    meta: "Newsroom",
    href: "/about/",
    text: "Mission, reporting approach, independence and contact details.",
  },
  {
    type: "Page",
    title: "Editorial Standards",
    meta: "Newsroom",
    href: "/editorial-standards/",
    text: "Standards for accuracy, sourcing, fairness, attribution and corrections.",
  },
  {
    type: "Page",
    title: "Corrections",
    meta: "Newsroom",
    href: "/corrections/",
    text: "How to report an error and read the corrections log.",
  },
  {
    type: "Page",
    title: "Contact and confidential tips",
    meta: "Newsroom",
    href: "/contact/",
    text: "Send a story lead, share a public record, correct an error or send a confidential tip.",
  },
];

export function buildSearchIndex(): SearchItem[] {
  const items: SearchItem[] = [];

  for (const article of articles) {
    items.push({
      type: "Story",
      title: article.title,
      meta: `${article.section} · ${article.date}`,
      href: `/articles/${article.slug}/`,
      text: `${article.dek} ${article.eyebrow} ${article.author}`,
    });
  }

  for (const record of records) {
    items.push({
      type: "Record",
      title: record.title,
      meta: `${record.category} · ${record.agency} · ${record.format}`,
      href: `/records/?q=${encodeURIComponent(record.title)}`,
      text: record.description,
    });
  }

  for (const resource of resources) {
    items.push({
      type: "Guide",
      title: resource.title,
      meta: resource.type,
      href: resource.href,
      text: resource.description,
      external: resource.external,
    });
  }

  items.push(...pages);

  return items;
}
