import Link from "next/link";
import { notFound } from "next/navigation";
import { Archive, Study } from "@/features/editorial";
import { Runway, Plate } from "@/features/runway";
import { Bag, Catalog, Grid, ProductPage } from "@/features/shop";
import {
  collections,
  products,
  routes,
  photo,
  titleFor,
  number,
} from "@/features/data";
type Props = { params: Promise<{ path: string[] }> };
export function generateStaticParams() {
  return routes.map((r) => ({ path: r.split("/") }));
}
export async function generateMetadata({ params }: Props) {
  const route = (await params).path.join("/"),
    title = titleFor(route);
  return {
    title,
    openGraph: { title: title + " | SÉVRA", images: ["/form.webp"] },
  };
}
export default async function Page({ params }: Props) {
  const { path } = await params;
  if (!routes.includes(path.join("/"))) notFound();
  const [kind, slug] = path,
    i = collections.findIndex((c) => c.slug === slug),
    c = collections[i];
  switch (kind) {
    case "cart":
    case "checkout":
      return <Bag checkout={kind === "checkout"} />;
    case "wishlist":
    case "shop":
      return <Catalog wishlist={kind === "wishlist"} />;
    case "product":
      return <ProductPage p={products.find((p) => p.slug === slug)!} />;
    case "lookbook":
      return (
        <>
          <h1 className="sr">Lookbook</h1>
          <Runway start={i} />
        </>
      );
    case "about":
      return (
        <>
          <section className="page pair">
            <div>
              <small>About SÉVRA</small>
              <h1>The house</h1>
              <p>
                We design clothes on a moving body. A coat has to hold its shape
                in a doorway and give at the elbow when its wearer reaches for
                the handle.
              </p>
              <p>
                Each piece begins as a full-scale cotton study. We mark the
                tension points in chalk, then cut the final cloth around those
                marks.
              </p>
            </div>
            <img src="/2.webp" alt="Layered flounces of copper organza" />
          </section>
          <Study />
        </>
      );
    case "contact":
      return (
        <section className="page narrow">
          <h1>Contact</h1>
          <p>
            SÉVRA is a fictional fashion house created by WELSE. The pieces are
            portfolio studies and are unavailable for purchase.
          </p>
          <h2>Studio enquiries</h2>
          <p>
            For design or development enquiries, reach WELSE through the
            portfolio where you found this project.
          </p>
          <Link className="cta" href="/about">
            Explore the house
          </Link>
        </section>
      );
  }
  const journal = kind === "journal";
  if (!slug)
    return (
      <section className="page">
        <h1>{journal ? "Journal" : "Collections"}</h1>
        {!journal && (
          <Link className="cta" href="/#gallery">
            Enter spatial gallery ↗
          </Link>
        )}
        <Archive journal={journal} />
      </section>
    );
  return (
    <section className="page">
      <div className="pair">
        <img
          src={photo(journal ? i + 4 : i)}
          alt={journal ? products[i + 4].description : c.intro}
        />
        <div>
          <small>
            Collection 0{number(i)} / {c.season}
          </small>
          <h1>{journal ? c.story : c.title}</h1>
          <p>{journal ? c.body : c.intro}</p>
          <Link
            className="cta"
            href={(journal ? "/collections/" : "/lookbook/") + slug}
          >
            {journal ? "View collection" : "Enter lookbook"} ↗
          </Link>
        </div>
      </div>
      {journal ? (
        <article className="narrow">
          <Plate i={i} />
          <Link href="/journal">All stories ↗</Link>
        </article>
      ) : (
        <>
          <h2>The pieces</h2>
          <Grid items={[products[i], products[i + 4]]} />
          <Link href={"/journal/" + slug}>Read the story · {c.story} ↗</Link>
        </>
      )}
    </section>
  );
}
