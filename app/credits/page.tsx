import type { Metadata } from "next";
import Link from "next/link";
import credits from "@/content/credits.json";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `Photo credits: ${site.name}`,
  description: "Authors and licences of the photographs used on this preview build.",
};

export default function Credits() {
  return (
    <main className="credits wrap">
      <Link className="link" href="/">
        Back to {site.name}
      </Link>
      <h1>Photo credits</h1>
      <p className="credits__intro">
        This preview uses photographs from Wikimedia Commons in place of the hotel&apos;s own. Each one was cropped and
        colour-graded for this site, and the edited versions are shared under the same licence as the original.
      </p>
      <ul>
        {credits.map((c) => (
          <li key={c.file}>
            <span>{c.where}</span>
            <span>
              <a href={c.source} target="_blank" rel="noopener">
                {c.title}
              </a>{" "}
              by {c.author}
            </span>
            <span>
              <a href={c.licenceUrl} target="_blank" rel="noopener">
                {c.licence}
              </a>
            </span>
          </li>
        ))}
      </ul>
    </main>
  );
}
