import type { Metadata } from "next";
import React from "react";

const DESCRIPTION = "Software, Design, and 3D projects by Ben Winding.";

export const metadata: Metadata = {
  title: "Projects - Ben Winding",
  description: DESCRIPTION,
  openGraph: {
    title: "Projects - Ben Winding",
    description: DESCRIPTION,
    images: ["/imgur/orqq5jB.jpg"],
  },
};

export default function ProjectsLayout(props: React.PropsWithChildren) {
  return props.children;
}
