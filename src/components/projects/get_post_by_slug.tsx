import fs from "fs";
import { join } from "path";
import util from "util";

import matter from "gray-matter";
import { compileMDX } from "next-mdx-remote/rsc";
import { PhotoGallery } from "./PhotoGallery";
import { GetProjectBySlug } from "./projects-service";

const readFile = util.promisify(fs.readFile);

const POSTS_DIR = join(process.cwd(), "src/projects");
const SOURCE_EXTENSIONS = ["mdx", "md"];

function getSourcePath(slug: string) {
  for (const extension of SOURCE_EXTENSIONS) {
    const fullPath = join(POSTS_DIR, `${slug}.${extension}`);
    if (fs.existsSync(fullPath)) return fullPath;
  }
  throw new Error(`No .md or .mdx file found for project "${slug}"`);
}

export const getPostBySlug = async (slug: string) => {
  const fullPath = getSourcePath(slug);
  const fileContents = await readFile(fullPath, "utf8");

  // Frontmatter is parsed into the generated project data, so just strip it here.
  const matterResult = matter(fileContents);
  const metadata = GetProjectBySlug(slug);

  const components = {
    Gallery: ({ name }: { name: string }) => (
      <PhotoGallery
        photoUrls={metadata?.galleries?.[name] ?? []}
        descriptions={metadata?.gallery_descriptions}
      />
    ),
  };

  const { content } = await compileMDX({
    source: matterResult.content,
    components,
  });

  return { slug, content, metadata };
};
