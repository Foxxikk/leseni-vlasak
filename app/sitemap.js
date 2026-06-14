import { posts } from "@/lib/posts";

const base = process.env.SITE_URL || "https://leseni-vlasak.vercel.app";

export default function sitemap() {
  const routes = [
    "",
    "/sluzby",
    "/kalkulacka",
    "/poptavka",
    "/realizace",
    "/o-nas",
    "/blog",
    "/kontakt",
  ].map((r) => ({ url: `${base}${r}`, lastModified: new Date() }));

  const blog = posts.map((p) => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: new Date(p.date),
  }));

  return [...routes, ...blog];
}
