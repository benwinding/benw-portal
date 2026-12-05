import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Home",
  openGraph: {
    images: ["/imgur/orqq5jB.jpg"],
    title: "Home - Ben Winding",
    description: "A web developer from Adelaide, South Australia.",
  },
};

export default function ProjectsLayout(props: React.PropsWithChildren) {
  return props.children;
}
