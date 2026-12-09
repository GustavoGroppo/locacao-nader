import type { APIRoute } from "astro";
import { SITE_URL } from "@/data/company";
import { ALL_ROUTE_PATHS } from "@/data/routes";

export const GET: APIRoute = () => {
  const urls = ALL_ROUTE_PATHS.map((path) => {
    const loc = path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
    const priority =
      path === "/"
        ? "1.0"
        : ["/munck", "/retroescavadeira", "/basculante", "/picao"].includes(path)
          ? "0.9"
          : "0.3";
    const changefreq = priority === "0.3" ? "yearly" : "weekly";
    return `  <url>\n    <loc>${loc}</loc>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
  }).join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
