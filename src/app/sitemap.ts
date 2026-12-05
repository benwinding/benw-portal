import { cachedFetchAllBlogPosts } from "components/blog/serverFetchAllBlogPosts";
import { makePathSafe } from "components/search/SearchResult";
import fs from "fs";
import type { MetadataRoute } from "next";
import path from "path";
import { PROJECTS, TAGS } from "src/projects.generated";

export const dynamic = "force-static";

const SITE_URL = (process.env.SITE_URL || "https://benwinding.com").replace(/\/$/, "");
const PUBLIC_DIR = path.join(process.cwd(), "public");

// Fragments, redirects, and verification files are not standalone pages.
const EXCLUDED_PUBLIC_HTML = new Set([
  "3d/loading-iframe.html",
  "bender-dating-app.html",
  "google91ab19b9428bca2d.html",
]);

function listHtmlFiles(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) return listHtmlFiles(fullPath);
    return entry.name.endsWith(".html") ? [fullPath] : [];
  });
}

function getPublicPageRoutes() {
  return listHtmlFiles(PUBLIC_DIR)
    .map(filePath => path.relative(PUBLIC_DIR, filePath).split(path.sep).join("/"))
    .filter(relativePath => !EXCLUDED_PUBLIC_HTML.has(relativePath))
    .map(relativePath =>
      relativePath.endsWith("index.html")
        ? `/${relativePath.slice(0, -"index.html".length)}`
        : `/${relativePath}`
    );
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const blogPosts = await cachedFetchAllBlogPosts();
  const blogTags = blogPosts.flatMap(post => post.tags.map(tag => tag.name));
  const allTags = Array.from(new Set([...TAGS, ...blogTags, "blog", "project"])).sort();

  const routes = [
    "/",
    "/about",
    "/contact",
    "/craft",
    "/projects",
    "/meta/how",
    ...PROJECTS.map(project => `/projects/${project.slug}`),
    ...allTags.map(tag => `/tags/${makePathSafe(tag)}`),
    ...getPublicPageRoutes(),
  ];

  return routes.map(route => ({
    url: `${SITE_URL}${route}`,
  }));
}
