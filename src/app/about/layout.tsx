import type { Metadata } from "next";
import React from "react";

const DESCRIPTION = "About Ben Winding, a web developer from Adelaide, South Australia.";

export const metadata: Metadata = {
  title: "About - Ben Winding",
  description: DESCRIPTION,
  openGraph: {
    title: "About - Ben Winding",
    description: DESCRIPTION,
    images: ["/imgur/orqq5jB.jpg"],
  },
};

export default function AboutLayout(props: React.PropsWithChildren) {
  return props.children;
}
