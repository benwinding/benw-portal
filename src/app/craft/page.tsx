"use client";
import { GetProjectsAll, Project } from "components/projects";
import { isVideo } from "components/projects/PhotoGallery";
import { RainbowText } from "components/RainbowText";
import { project2Result, SearchResult } from "components/search/SearchResult";
import dayjs from "dayjs";
import Link from "next/link";
import React from "react";

type FourPhotoUrls = [string, string, string, string];

export default function Page() {
  return (
    <div className="flex flex-col gap-6 pt-2">
      <RainbowText text="BenWinding" />
      <Blurb />
      <CraftProjects />
    </div>
  );
}

function Blurb() {
  return (
    <div>
      <h1 className="text-3xl pb-4">Craft projects</h1>
      <p>
        I've always enjoyed the satisfaction of building things and watching them come to life. I prefer working with
        wood, but have ventured into welding too. Here's a gallery of some projects throughout the years
      </p>
    </div>
  );
}

function CraftProjects() {
  // TODO (add list only projects tagged with craft)
  // Each item in list should link to the main page

  const craftProjects = GetProjectsAll().filter(({ tags }) => tags.includes("craft"));
  return (
    <div className="flex flex-col gap-3">
      {craftProjects.map(project => <CraftProjectItem key={project.name} project={project} />)}
    </div>
  );
}

function CraftProjectItem(props: { project: Project }) {
  const { tags, href, date } = project2Result(props.project);
  const previewUrls = getPreviewUrls(props.project);
  return (
    <div className="relative p-2 border-2 border-gray-200 rounded-lg hover:bg-cyan-400 hover:bg-opacity-50 hover:border-cyan-400 focus-within:bg-red-200">
      <MultiLink href={href} className="absolute inset-0">
        <span className="sr-only">View {props.project.name}</span>
      </MultiLink>
      <div className="flex flex-row items-center gap-2">
        {props.project.thumbnail
          ? <img className="h-14 w-14 shrink-0 object-cover" src={props.project.thumbnail} alt="" loading="lazy" />
          : null}
        <div className="flex flex-col">
          <span>{props.project.name}</span>
          <div className="flex flex-row flex-wrap items-center gap-1">
            <span className="text-xs text-gray-500">{formatDate(date)}</span>
            <div className="relative z-10 flex flex-wrap gap-1">
              <ResultTagList tags={tags} />
            </div>
          </div>
        </div>
      </div>
      {previewUrls && <MiniGalleryPreview name={props.project.name} photoUrls={previewUrls} />}
    </div>
  );
}

function getPreviewUrls(project: Project): FourPhotoUrls | undefined {
  const previewImages = project.preview_images?.length ? project.preview_images : undefined;
  const source = previewImages ?? project.gallery ?? Object.values(project.galleries ?? {}).flat();
  const jpgUrls = source.filter(url => !isVideo(url));
  if (jpgUrls.length < 4) {
    return undefined;
  }
  return [jpgUrls[0], jpgUrls[1], jpgUrls[2], jpgUrls[3]];
}

function MiniGalleryPreview(props: { name: string; photoUrls: FourPhotoUrls }) {
  return (
    <div className="mt-2 grid grid-cols-3 gap-1 md:grid-cols-4" aria-label={`${props.name} photos`}>
      {props.photoUrls.map((photoUrl, index) => (
        <img
          className={`h-32 md:h-auto md:aspect-square w-full rounded object-cover ${
            index === 3 ? "col-span-3 md:col-span-1" : ""
          }`}
          src={photoUrl}
          alt={`${props.name} photo ${index + 1}`}
          loading="lazy"
          key={photoUrl}
        />
      ))}
    </div>
  );
}

function ResultTagList(props: { tags: SearchResult["tags"] }) {
  return (
    <>
      {props.tags.map(tag => (
        <Tag
          key={tag.href}
          href={tag.href}
          label={tag.label}
          classNames={"border-gray-500 text-gray-500"}
        />
      ))}
    </>
  );
}

function Tag(props: { href: string; label: string; classNames: string }) {
  return (
    <MultiLink href={props.href} className={`text-xs border-2 ${props.classNames} px-2 py-0 rounded-full`}>
      {props.label}
    </MultiLink>
  );
}

function MultiLink(props: { href: string; className?: string; children: React.ReactNode | React.ReactNode[] }) {
  if (props.href.startsWith("http")) {
    return <a {...props} />;
  }
  return <Link {...props} />;
}

function formatDate(date: Date) {
  return dayjs(date).format("YYYY");
}
