import { site } from "@/data/site";

export const dynamic = "force-static";

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/thank-you"] },
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url
  };
}
