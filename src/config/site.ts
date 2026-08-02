export const siteConfig = {
  name: "0xSubra",
  title: "0xSubra",
  description:
    "Personal engineering knowledge base. Writing, projects, notes, and build logs.",
  url: "https://subra.dev",
  author: {
    name: "0xSubra",
    email: "[EMAIL_ADDRESS]",
    twitter: "@0xSubra",
  },
  links: {
    github: "https://github.com/0xSubra",
    twitter: "https://twitter.com/0xSubra",
  },
} as const;

export type SiteConfig = typeof siteConfig;
