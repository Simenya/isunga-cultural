import { experiences, site } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap() {
  const pages = ["", "/about", "/book"].map((path) => ({
    url: `${site.url}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.8
  }));
  const experiencePages = experiences.map((experience) => ({
    url: `${site.url}/experiences/${experience.id}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7
  }));
  return [...pages, ...experiencePages];
}
