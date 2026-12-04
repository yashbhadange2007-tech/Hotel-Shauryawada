"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";

/** Fixed header. Transparent over the tour, solid once the tour has scrolled away. */
export default function Header() {
  const [past, setPast] = useState(false);

  useEffect(() => {
    const tour = document.querySelector(".tour");
    if (!tour) return;
    const io = new IntersectionObserver(
      ([entry]) => setPast(!entry.isIntersecting && entry.boundingClientRect.top < 0),
      { rootMargin: "-72px 0px 0px 0px" },
    );
    io.observe(tour);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <header className="head" data-past={past}>
        <div className="head__in">
          <a className="brand" href="#top" aria-label={`${site.name}, back to the top`}>
            <span className="brand__mr" lang="mr" aria-hidden="true">
              {site.nameMr}
            </span>
            <span className="brand__en" aria-hidden="true">
              {site.name}
            </span>
          </a>
          <nav className="head__nav" aria-label="Main">
            <a href="#dishes" className="head__dishes">
              Dishes
            </a>
            <a href="#menu">Menu</a>
            <a href="#visit">Visit</a>
            <a className="btn btn--small head__cta" href={site.mapsUrl} target="_blank" rel="noopener" tabIndex={past ? 0 : -1}>
              Get directions
            </a>
          </nav>
        </div>
      </header>
      <div className="bar" data-past={past}>
        <a className="btn" href={site.mapsUrl} target="_blank" rel="noopener" tabIndex={past ? 0 : -1}>
          Get directions
        </a>
        <a className="btn btn--quiet" href={site.phoneHref} tabIndex={past ? 0 : -1}>
          Call
        </a>
      </div>
    </>
  );
}
