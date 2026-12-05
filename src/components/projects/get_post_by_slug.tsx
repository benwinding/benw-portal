import fs from "fs";
import { join } from "path";
import util from "util";

import matter from "gray-matter";
import { compileMDX } from "next-mdx-remote/rsc";
import { PhotoGallery } from "./PhotoGallery";
import { Project, projectSchema } from "./project_schema";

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

async function readProjectSource(slug: string) {
  const fullPath = getSourcePath(slug);
  const fileContents = await readFile(fullPath, "utf8");

  // Frontmatter is the source of truth for the project page. Parse it directly
  // (rather than reading the generated list) so galleries and other metadata
  // stay in sync while editing MDX in dev.
  const matterResult = matter(fileContents);
  const metadata = projectSchema.parse({ slug, ...matterResult.data }) as Project;

  return { matterResult, metadata };
}

export const getProjectMetadata = async (slug: string): Promise<Project> => {
  const { metadata } = await readProjectSource(slug);
  return metadata;
};

export const getPostBySlug = async (slug: string) => {
  const { matterResult, metadata } = await readProjectSource(slug);

  const components = {
    Gallery: ({ name }: { name: string }) => {
      const photoUrls = metadata.galleries?.[name] ?? [];
      if (photoUrls.length === 0) {
        console.warn(`[projects] Gallery "${name}" is empty or undefined in ${slug}.mdx`);
      }
      return <PhotoGallery photoUrls={photoUrls} descriptions={metadata.gallery_descriptions} />;
    },
  };

  const { content } = await compileMDX({
    source: matterResult.content,
    components,
  });

  return { slug, content, metadata };
};
