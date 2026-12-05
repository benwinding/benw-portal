import { LayoutProject } from "components/projects/LayoutProject";
import { PhotoGallery } from "components/projects/PhotoGallery";
import { getPostBySlug } from "components/projects/projects-service2";
import React from "react";
import { PROJECTS } from "src/projects.generated";
import "github-markdown-css/github-markdown.css";

type PageParams = {
  slug: string;
};

type PageInitialProps = {
  params: PageParams;
};

const Page = async (props: PageInitialProps) => {
  const item = await getPostBySlug(props.params.slug);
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
  return <LayoutProject project={item.metadata} >
    {markdownRendered}
    {legacyGallery}
  </LayoutProject>;
};
export default Page;

export async function generateStaticParams(): Promise<PageParams[]> {
  return PROJECTS.map(({ slug }) => ({ slug }));
}
