import type { Metadata } from "next";
import Link from "next/link";
import credits from "@/content/credits.json";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `Photo sources: ${site.name}`,
  description: "Where each photograph on this preview build came from, and who took it.",
};

export default function Credits() {
  const guests = credits.filter((c) => c.kind === "guest").length;

  return (
    <main className="credits wrap">
      <Link className="link" href="/">
        Back to {site.name}
      </Link>
      <h1>Photo sources</h1>
      <p className="credits__intro">
        Every photograph on this site shows {site.name} and comes from its{" "}
        <a href={site.listingUrl} target="_blank" rel="noopener">
          Google Maps listing
        </a>
        . {guests} of the {credits.length} were posted there by guests and belong to them. They are here for this
        preview only: before the site goes public, ask each guest or put the hotel&apos;s own photograph in its place.
      </p>
      <ul>
        {credits.map((c) => (
          <li key={c.file}>
            <span>{c.where}</span>
            <span>
              Photo by {c.by}
              {c.when ? `, ${c.when}` : ""}
            </span>
            <span>{c.kind === "hotel" ? "The hotel's own" : "Guest photo, needs permission"}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}
