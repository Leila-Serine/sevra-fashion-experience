"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { collections, number, products } from "./data";
import { Look } from "./look";
import css from "./runway.module.css";
export function Runway({ start }: { start: number }) {
  const path = usePathname();
  const index = collections.findIndex((c) => path === "/lookbook/" + c.slug);
  const i = index < 0 ? start : index,
    c = collections[i];
  return (
    <>
      <section aria-label="Campaign" className={css.runway}>
        <div className={css.portrait}>
          <Link
            href={"/collections/" + c.slug}
            key={c.slug}
            aria-label={"Explore " + c.title}
          >
            <img src={"/silhouette-" + i + ".webp"} alt={c.intro} />
            <small>
              {c.season} <ArrowUpRight />
            </small>
          </Link>
        </div>
        <Look start={start} />
      </section>
      <section key={c.slug} className={css.notes}>
        <div>
          <small>Studio notes / 0{number(i)}</small>
          <h2>{c.story}</h2>
          <p>{c.body}</p>
          <Link href={"/journal/" + c.slug}>
            Read the story <ArrowUpRight />
          </Link>
        </div>
        <Link
          className={css.accessory}
          href={"/product/" + products[i + 4].slug}
        >
          <img
            src={"/" + (i + 4) + ".webp"}
            alt={products[i + 4].description}
          />
          <span>
            {products[i + 4].name} <ArrowUpRight />
          </span>
        </Link>
      </section>
    </>
  );
}
export function Plate({ i }: { i: number }) {
  const c = collections[i];
  return (
    <section className={css.spread}>
      <div>
        <img loading="lazy" src={"/silhouette-" + i + ".webp"} alt={c.intro} />
      </div>
      <div>
        <small>
          {c.season} / 0{number(i)}
        </small>
        <h2>{c.title}</h2>
        <p>{c.end}</p>
        <Link className="cta" href={"/lookbook/" + c.slug}>
          View the look <ArrowUpRight />
        </Link>
      </div>
    </section>
  );
}
