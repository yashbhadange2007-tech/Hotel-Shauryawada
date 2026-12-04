import Link from "next/link";
import Header from "@/components/Header";
import Tour from "@/components/Tour";
import { dishes, menu, reviews, site, visit } from "@/content/site";

type Photo = { name: string; widths: [number, number]; w: number; h: number; alt: string; sizes: string };

function Img({ name, widths, w, h, alt, sizes }: Photo) {
  return (
    <img
      src={`/img/${name}-${widths[0]}.webp`}
      srcSet={widths.map((x) => `/img/${name}-${x}.webp ${x}w`).join(", ")}
      sizes={sizes}
      width={w}
      height={h}
      alt={alt}
      loading="lazy"
      decoding="async"
    />
  );
}

export default function Page() {
  const [lead, ...others] = dishes;

  return (
    <>
      <a className="skip" href="#dishes">
        Skip the tour
      </a>
      <Header />

      <main id="top">
        <Tour />

        <section id="dishes" className="dishes section">
          <div className="wrap">
            <div className="section__head">
              <h2>What guests order most</h2>
              <p>
                Counted from the hotel&apos;s Google reviews: chicken raan is named in {reviews.mentions.chickenRaan} of
                them, mutton thali in {reviews.mentions.muttonThali}.
              </p>
            </div>

            <article className="dish dish--lead">
              <div className="dish__media">
                <Img name={lead.img} widths={[800, 1400]} w={1400} h={933} alt={lead.alt} sizes="(max-width: 860px) 100vw, 780px" />
              </div>
              <div className="dish__text">
                <p className="dish__mr" lang="mr">
                  {lead.mr}
                </p>
                <h3>{lead.en}</h3>
                <p className="dish__body">{lead.body}</p>
                <p className="dish__price">{lead.price}</p>
              </div>
            </article>

            <div className="dish-pair">
              {others.map((d) => (
                <article className="dish" key={d.id}>
                  <div className="dish__media">
                    <Img name={d.img} widths={[560, 1040]} w={1040} h={780} alt={d.alt} sizes="(max-width: 860px) 100vw, 580px" />
                  </div>
                  <div className="dish__text">
                    <p className="dish__mr" lang="mr">
                      {d.mr}
                    </p>
                    <h3>{d.en}</h3>
                    <p className="dish__body">{d.body}</p>
                    <p className="dish__price">{d.price}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="band section" aria-labelledby="band-title">
          <div className="wrap band__grid">
            <div className="band__text">
              <p className="band__mr" lang="mr" aria-hidden="true">
                {site.taglineMr}
              </p>
              <h2 id="band-title">Bet gavakadcha: a feast, the village way</h2>
              <p>
                It is the line under the name on the gate. Gavakadcha means from the village: bhakri in place of roti,
                rassa in place of curry.
              </p>
            </div>
            <div className="band__media">
              <Img
                name="sign"
                widths={[520, 1000]}
                w={1000}
                h={1250}
                alt="The name Shauryawada in raised orange and yellow letters on the hotel's stone wall"
                sizes="(max-width: 860px) 100vw, 460px"
              />
            </div>
          </div>
        </section>

        <section id="menu" className="menu section">
          <div className="wrap menu__grid">
            <div className="menu__head">
              <h2>The menu, in short</h2>
              <p>Ten dishes from a longer card. Ask at the table for the rest.</p>
              <div className="menu__media">
                <Img
                  name="soup"
                  widths={[520, 1000]}
                  w={1000}
                  h={1333}
                  alt="A steel bowl of clear yellow mutton broth with a spoon in it"
                  sizes="(max-width: 860px) 100vw, 440px"
                />
              </div>
            </div>

            <div className="menu__list">
              {menu.map((g) => (
                <div className="menu__group" key={g.group}>
                  <h3>
                    {g.group}
                    <span lang="mr" aria-hidden="true">
                      {g.groupMr}
                    </span>
                  </h3>
                  <ul>
                    {g.items.map((item) => (
                      <li key={item.en}>
                        <span className="menu__name">
                          {item.en}
                          <span lang="mr">{item.mr}</span>
                        </span>
                        <span className="menu__leader" aria-hidden="true" />
                        <span className="menu__price">{item.price}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <p className="menu__note">
                Prices come from online listings and may have changed. The card at your table is the final word.
              </p>
            </div>
          </div>
        </section>

        <section id="visit" className="visit section">
          <div className="wrap">
            <p className="visit__mr" lang="mr" aria-hidden="true">
              {visit.districtMr}
            </p>
            <h2>Find the hotel at Handewadi, on the Katraj Bypass</h2>

            <div className="visit__grid">
              <div>
                <h3>Address</h3>
                <address>
                  {visit.address.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </address>
                <div className="visit__actions">
                  <a className="btn" href={site.mapsUrl} target="_blank" rel="noopener">
                    Get directions
                  </a>
                  <a className="link" href={site.phoneHref}>
                    Call {site.phone}
                  </a>
                </div>
              </div>
              <div>
                <h3>Hours</h3>
                <dl>
                  {visit.hours.map((h) => (
                    <div key={h.label}>
                      <dt>{h.label}</dt>
                      <dd>{h.time}</dd>
                    </div>
                  ))}
                </dl>
                <p className="visit__cost">
                  {visit.days}. {visit.costForTwo.text}.
                </p>
              </div>
              <div>
                <h3>More Shauryawada kitchens</h3>
                <ul>
                  {visit.outlets.map((o) => (
                    <li key={o.name}>
                      {o.name}, {o.city}
                    </li>
                  ))}
                </ul>
                <p className="visit__cost">
                  Rated {reviews.rating} from {reviews.count} reviews on{" "}
                  <a className="link" href={site.listingUrl} target="_blank" rel="noopener">
                    Google Maps
                  </a>
                  , {reviews.asOf}.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap foot__in">
          <p className="foot__brand">
            <span lang="mr" aria-hidden="true">
              {site.nameMrFull}
            </span>
            {site.name}, {site.city}
          </p>
          <p className="foot__note">
            Preview build. Photographs are from the hotel&apos;s Google Maps listing, most of them taken by guests.{" "}
            <Link className="link" href="/credits/">
              Photo sources
            </Link>
          </p>
        </div>
      </footer>
    </>
  );
}
