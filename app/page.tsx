import Link from "next/link";
import Header from "@/components/Header";
import Tour from "@/components/Tour";
import { dishes, menu, site, visit } from "@/content/site";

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
  const [raan, thali, masala] = dishes;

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
              <h2>Three plates to order first</h2>
              <p>
                The raan is the dish reviewers write about most. The thali puts the whole kitchen on one plate.
              </p>
            </div>

            <article className="dish dish--lead">
              <div className="dish__media">
                <Img name="raan" widths={[800, 1400]} w={1400} h={933} alt={raan.alt} sizes="(max-width: 860px) 100vw, 780px" />
              </div>
              <div className="dish__text">
                <p className="dish__mr" lang="mr">
                  {raan.mr}
                </p>
                <h3>{raan.en}</h3>
                <p className="dish__body">{raan.body}</p>
                <p className="dish__price">{raan.price}</p>
              </div>
            </article>

            <div className="dish-pair">
              {[
                { d: thali, img: "thali" },
                { d: masala, img: "masala" },
              ].map(({ d, img }) => (
                <article className="dish" key={d.id}>
                  <div className="dish__media">
                    <Img name={img} widths={[560, 1040]} w={1040} h={780} alt={d.alt} sizes="(max-width: 860px) 100vw, 580px" />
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
                गावाकडची चव
              </p>
              <h2 id="band-title">Gavakadchi chav, the taste of the village</h2>
              <p>Bhakri in place of roti. Kalvan in place of curry. Dry mutton with raw onion and a wedge of lime.</p>
            </div>
            <div className="band__media">
              <Img
                name="sukka"
                widths={[520, 1000]}
                w={1000}
                h={1250}
                alt="Dry-fried mutton on a leaf with a jowar flatbread, sliced onion and lime"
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
                  name="table"
                  widths={[520, 1000]}
                  w={1000}
                  h={1000}
                  alt="A steel thali with two gravies, rice, flatbread, onion and a pink bowl of solkadhi"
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
                Prices come from online listings for the Undri outlet and differ by outlet. The card at your table is
                the final word.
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
                <a className="btn" href={site.mapsUrl} target="_blank" rel="noopener">
                  Get directions
                </a>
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
                <p className="visit__cost">{visit.costForTwo.text}</p>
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
            Preview build. The photographs are licensed stand-ins, not the hotel&apos;s own.{" "}
            <Link className="link" href="/credits/">
              Photo credits
            </Link>
          </p>
        </div>
      </footer>
    </>
  );
}
