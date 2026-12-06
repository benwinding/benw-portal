import type { Metadata } from "next";
import React from "react";

const DESCRIPTION = "Woodworking and other various craft projects by Ben Winding.";

export const metadata: Metadata = {
  title: "Craft - Ben Winding",
  description: DESCRIPTION,
  openGraph: {
    title: "Craft - Ben Winding",
    description: DESCRIPTION,
    images: ["/imgur/orqq5jB.jpg"],
  },
};

export default function CraftLayout(props: React.PropsWithChildren) {
  return props.children;
}
