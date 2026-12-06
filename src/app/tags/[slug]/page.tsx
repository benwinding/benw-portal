import { cachedFetchAllBlogPosts } from "components/blog/serverFetchAllBlogPosts";
import { ResultsList } from "components/search/ResultsList";
import { blog2Result, makePathSafe, project2Result } from "components/search/SearchResult";
import type { Metadata } from "next";
import React from "react";
import { PROJECTS, TAGS } from "src/projects.generated";
import { HeadingTag } from "./HeadingTag";

type PageParams = {
  slug: string;
};

type PageInitialProps = {
  params: Promise<PageParams>;
};

export async function generateMetadata(props: PageInitialProps): Promise<Metadata> {
  const { slug } = await props.params;
  const { allTags } = await fetchAllResults();
  const label = allTags.find(tag => makePathSafe(tag) === slug) ?? slug;
  const description = `Projects and blog posts tagged "${label}" by Ben Winding.`;

  return {
    title: `Tag: ${label} - Ben Winding`,
    description,
    openGraph: {
      title: `Tag: ${label} - Ben Winding`,
      description,
      images: ["/imgur/orqq5jB.jpg"],
    },
  };
}

const Page = async (props: PageInitialProps) => {
  const { slug } = await props.params;

  const { allResults, allTags } = await fetchAllResults();
  const slugLabel = allTags.find(tag => makePathSafe(tag) === slug);
  const matchingResults = allResults.filter(result =>
    result.type === slug || result.tags.some(tag => tag.label === slugLabel)
  );

  return (
    <div className="flex flex-col gap-3">
      <h1 className="flex flex-row gap-2 items-center">
        <span>Tag</span>
        <span>→</span>
        <HeadingTag allTags={allTags || []} value={slugLabel} />
      </h1>
      <ResultsList results={matchingResults || []} selectedTagLabel={slug} />
    </div>
  );
};
export default Page;

export async function generateStaticParams(): Promise<PageParams[]> {
  const { allTags } = await fetchAllResults();
  return allTags.map((tag) => ({
    slug: makePathSafe(tag),
  }));
}

const fetchAllResults = async () => {
  const allBlogPosts = await cachedFetchAllBlogPosts();
  const blogPostTags = allBlogPosts.flatMap(post => post.tags).map(tag => tag.name);

  const allProjects = PROJECTS.map(project2Result);
  const allItemsBlog = allBlogPosts.map(blog2Result);

  const allResults = Array.from(
    new Set([
      ...allProjects,
      ...allItemsBlog,
    ]),
  );
  const allTags = Array.from(
    new Set([
      ...TAGS,
      ...blogPostTags,
      "blog",
      "project",
    ]),
  ).sort();
  return { allResults, allTags };
};
