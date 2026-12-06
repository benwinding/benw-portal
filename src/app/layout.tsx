import type { Metadata } from "next";
import React from "react";
import "./global.css";
import "../../public/fonts/font.css";
import { Header } from "components/Header";

const SITE_URL = (process.env.SITE_URL || "https://benwinding.com").replace(/\/$/, "");
const SITE_DESCRIPTION =
  "Welcome to my website! a place to explore my strange and wonderful projects of varying utility and novelty";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Ben Winding",
  description: SITE_DESCRIPTION,
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Ben Winding",
    title: "Ben Winding",
    description: SITE_DESCRIPTION,
    images: ["/imgur/orqq5jB.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ben Winding",
    description: SITE_DESCRIPTION,
    images: ["/imgur/orqq5jB.jpg"],
  },
};

export default function MyApp(props: React.PropsWithChildren) {
  return (
    <html lang="en">
      {
        /*
        <head /> will contain the components returned by the nearest parent
        head.tsx. Find out more at https://beta.nextjs.org/docs/api-reference/file-conventions/head
        */
      }
      <head />
      <body>
        <DefaultLayout>
          {props.children}
        </DefaultLayout>
      </body>
    </html>
  );
}

function DefaultLayout(props: { children: React.ReactNode }) {
  return (
    <div className="h-screen w-screen" style={{ overflowY: "overlay" as any, paddingRight: "10px" }}>
      <section className="max-w-[980px] mx-auto p-4 md:p-11 ">
        <Header />
        {props.children}
      </section>
    </div>
  );
}
