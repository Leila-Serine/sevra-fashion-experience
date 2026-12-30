import Gallery from "@/features/gallery";
import Link from "next/link";
import { Hero, Manifesto, Study, Archive } from "@/features/editorial";
import { Look } from "@/features/look";
import { Grid } from "@/features/shop";
import { products } from "@/features/data";
export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: "SÉVRA — The Art of Form",
            creator: { "@type": "Organization", name: "WELSE" },
            description:
              "A fictional fashion house and interactive portfolio study.",
          }),
        }}
      />
      <Hero />
      <Manifesto />
      <section className="pair feature reveal">
        <Link href="/collections/fluid-form" className="frame">
          <img
            loading="lazy"
            src="/0.webp"
            alt="Asymmetric champagne silk gown"
          />
        </Link>
        <div>
          <small>Collection 001</small>
          <h2>Fluid Form</h2>
          <p>One continuous line of satin, interrupted by a curve of bronze.</p>
          <Link className="cta" href="/collections/fluid-form">
            Explore the collection ↗
          </Link>
        </div>
      </section>
      <Study />
      <Gallery />
      <div id="fittings">
        <Look preview />
      </div>
      <section className="block">
        <h2>Selected pieces</h2>
        <Grid items={[0, 5, 2, 7].map((i) => products[i])} />
      </section>
      <section className="block">
        <h2>Journal</h2>
        <Archive journal />
      </section>
    </>
  );
}
