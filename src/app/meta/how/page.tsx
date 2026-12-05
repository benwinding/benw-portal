import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Meta - How?",
  openGraph: {
    images: ["/imgur/orqq5jB.jpg"],
    title: "Home - Ben Winding",
    description: "A web developer from Adelaide, South Australia.",
  },
};

export default function Page() {
  return (
    <>
      <h1>What?</h1>
      This website is an evolving expression of who I am and what I've done.

      <h1>How?</h1>
      This website is based on the code provided by Ali Spittel. The current technology stack is:
      <ul>
        <li>Vue js</li>
        <li>Webpack</li>
        <li>Sass</li>
        <li>Font Awesome</li>
      </ul>
    </>
  );
}
