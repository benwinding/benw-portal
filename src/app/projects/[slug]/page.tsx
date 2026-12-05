import { getPostBySlug, getProjectMetadata } from "components/projects/get_post_by_slug";
import { LayoutProject } from "components/projects/LayoutProject";
import { PhotoGallery } from "components/projects/PhotoGallery";
import type { Metadata } from "next";
import React from "react";
import { PROJECTS } from "src/projects.generated";
import "github-markdown-css/github-markdown.css";

type PageParams = {
  slug: string;
};

type PageInitialProps = {
  params: Promise<PageParams>;
};

export async function generateMetadata(props: PageInitialProps): Promise<Metadata> {
  const { slug } = await props.params;
  const project = await getProjectMetadata(slug);
  const title = `${project.name} - Ben Winding`;

  return {
    title,
    description: project.description,
    openGraph: {
      type: "article",
      title,
      description: project.description,
      images: [project.thumbnail],
    },
  };
}

const Page = async (props: PageInitialProps) => {
  const { slug } = await props.params;
  const item = await getPostBySlug(slug);
  const markdownRendered = (
    <article className="markdown-body w-full mx-auto pt-4">
      {item.content}
    </article>
  );
  const legacyGallery = item.metadata.gallery != null && item.metadata.galleries == null
    ? (
      <PhotoGallery
        photoUrls={item.metadata.gallery}
        descriptions={item.metadata.gallery_descriptions}
      />
    )
    : null;
  return (
    <LayoutProject project={item.metadata}>
      {markdownRendered}
      {legacyGallery}
    </LayoutProject>
  );
};
export default Page;

export async function generateStaticParams(): Promise<PageParams[]> {
  return PROJECTS.map(({ slug }) => ({ slug }));
}
