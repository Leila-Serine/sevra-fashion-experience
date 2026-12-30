"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, ArrowRight, Pause, Play } from "lucide-react";
import { collections, photo, number } from "./data";
import { Arrows } from "./look";
import Scene from "./scene";
export function Hero() {
  const [i, set] = useState(0),
    [paused, pause] = useState(false),
    c = collections[i];
  return (
    <section className="hero">
      <div className="plate" key={i}>
        {i === 0 ? (
          <Scene paused={paused} />
        ) : (
          <img src={photo(i)} alt={c.intro} />
        )}
      </div>
      <div className="heroText">
        <small>
          <i />
          Collection 0{number(i)} &nbsp; / &nbsp; {c.title}
        </small>
        <h1>
          The Art
          <br />
          <em>of Form</em>
        </h1>
        <Link
          className="cta"
          href={"/collections/" + c.slug}
          onPointerMove={(e) => {
            const b = e.currentTarget.getBoundingClientRect();
            e.currentTarget.style.translate =
              (e.clientX - b.left - b.width / 2) * 0.05 +
              "px " +
              (e.clientY - b.top - b.height / 2) * 0.12 +
              "px";
          }}
          onPointerLeave={(e) => (e.currentTarget.style.translate = "")}
        >
          Discover collection <ArrowUpRight />
        </Link>
      </div>
      <div className="base">
        <a href="#form">
          <ArrowDown /> Scroll to explore
        </a>
        {!i && (
          <button
            className="motion"
            aria-label={paused ? "Play motion" : "Pause motion"}
            onClick={() => pause(!paused)}
          >
            {paused ? <Play /> : <Pause />}
          </button>
        )}
        <Arrows index={i} move={(d) => set((i + d + 4) % 4)} />
      </div>
    </section>
  );
}
export function Archive({ journal = false }: { journal?: boolean }) {
  const [season, set] = useState("All");
  return (
    <>
      {!journal && (
        <fieldset>
          {["All", "Spring / Summer", "Autumn / Winter"].map((v) => (
            <button key={v} aria-pressed={season === v} onClick={() => set(v)}>
              {v}
            </button>
          ))}
        </fieldset>
      )}
      <div className={journal ? "stories" : "archive"}>
        {collections.map((c, i) =>
          season === "All" || season === c.season ? (
            <Link
              className="reveal"
              key={c.slug}
              href={(journal ? "/journal/" : "/collections/") + c.slug}
            >
              <div className="frame">
                <img
                  loading="lazy"
                  src={photo(journal ? i + 4 : i)}
                  alt={c.intro}
                />
              </div>
              <small>
                {journal ? c.title : "0" + number(i) + " / " + c.season}
              </small>
              <h3>
                {journal ? c.story : c.title} <ArrowUpRight />
              </h3>
            </Link>
          ) : null,
        )}
      </div>
    </>
  );
}
const materials = ["Silk", "Satin", "Organza", "Glass", "Bronze", "Light"];
export function Study() {
  const [m, set] = useState(0);
  return (
    <section className="study pair">
      <div className="sample">
        <Scene material={m} key={m} />
      </div>
      <div>
        <small>Material study / {number(m)}</small>
        <h2>{materials[m]}</h2>
        <p>
          {
            [
              "Fine fibres let the folds fall close together. We cut on the bias to release them.",
              "Long floats in the weave carry a single highlight all the way down the dress.",
              "A crisp, open weave holds air between layers. Each overlap adds a shade of copper.",
              "A curved surface bends the outline of the cloth behind it. We traced that curve for the cuff.",
              "We polish the outer edge and leave the inner surface brushed to soften the reflection.",
              "A low beam brings out the ridges of the silk. Diffuse light lets them disappear.",
            ][m]
          }
        </p>
        <fieldset>
          {materials.map((v, i) => (
            <button aria-pressed={m === i} key={v} onClick={() => set(i)}>
              {v}
            </button>
          ))}
        </fieldset>
      </div>
    </section>
  );
}
export function Manifesto() {
  return (
    <section className="manifest reveal" id="form">
      <small>The house of SÉVRA</small>
      <h2>
        Form begins with a fold. The body gives it movement. The wearer gives it
        meaning.
      </h2>
      <Link href="/about">
        Our philosophy <ArrowRight />
      </Link>
    </section>
  );
}
