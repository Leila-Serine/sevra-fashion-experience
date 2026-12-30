"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Maximize, Plus, ZoomIn } from "lucide-react";
import Link from "next/link";
import { collections, products, photo, number } from "./data";
import { useBag } from "./store";
export function Arrows({
  index,
  move,
}: {
  index: number;
  move: (d: number) => void;
}) {
  return (
    <div className="arrows">
      <button
        aria-label="Previous look"
        className="round glass"
        onClick={() => move(-1)}
      >
        <ArrowLeft />
      </button>
      <span key={index} aria-live="polite">
        {number(index)}
      </span>
      <i>
        <b style={{ width: 25 * (index + 1) + "%" }} />
      </i>
      04
      <button
        className="round glass"
        aria-label="Next look"
        onClick={() => move(1)}
      >
        <ArrowRight />
      </button>
    </div>
  );
}
export function Look({
  start = 0,
  preview = false,
}: {
  start?: number;
  preview?: boolean;
}) {
  const [i, show] = useState(start),
    [lens, zoom] = useState(false),
    [back, reverse] = useState(false),
    { open, panel } = useBag(),
    drag = useRef<number | null>(null),
    stage = useRef<HTMLDivElement>(null);
  const c = collections[i];
  function go(index: number) {
    reverse(index < i);
    const n = (index + 4) % 4;
    show(n);
    zoom(false);
    if (!preview)
      history.replaceState(null, "", "/lookbook/" + collections[n].slug);
  }
  useEffect(() => {
    if (preview || panel) return;
    function key(e: KeyboardEvent) {
      if (e.key === "ArrowLeft") go(i - 1);
      if (e.key === "ArrowRight") go(i + 1);
      if (e.key === "Escape") zoom(false);
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });
  return (
    <div className={"look " + (preview ? "preview" : "")} ref={stage}>
      <div
        className={"stage " + (lens ? "lens" : "")}
        key={i}
        style={{ animationName: back ? "unfoldBack" : "unfold" }}
        onPointerDown={(e) => {
          if ((e.target as Element).closest("button")) return;
          drag.current = e.clientX;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerCancel={() => (drag.current = null)}
        onPointerUp={(e) => {
          if (
            drag.current !== null &&
            !lens &&
            Math.abs(e.clientX - drag.current) > 45
          )
            go(i + (e.clientX < drag.current ? 1 : -1));
          drag.current = null;
        }}
        onPointerMove={(e) => {
          const el = e.currentTarget,
            r = el.getBoundingClientRect();
          el.style.setProperty(
            "--x",
            (100 * (e.clientX - r.left)) / r.width + "%",
          );
          el.style.setProperty(
            "--y",
            (100 * (e.clientY - r.top)) / r.height + "%",
          );
        }}
      >
        <img draggable="false" src={photo(i)} alt={products[i].description} />
        {lens ? (
          <div
            className="optic"
            style={{ backgroundImage: "url(" + photo(i) + ")" }}
          />
        ) : (
          <button
            className="hot round glass"
            style={{
              left: [62, 44, 41, 51][i] + "%",
              top: [50, 38, 56, 64][i] + "%",
            }}
            aria-label={"View " + products[i].name}
            onClick={() => open(products[i])}
          >
            <Plus />
          </button>
        )}
      </div>
      <div className="caption">
        <small>Lookbook / 0{number(i)}</small>
        <h2>{c.title}</h2>
        <div className="line">
          <button
            className="round"
            aria-label="Magnify"
            aria-pressed={lens}
            onClick={() => zoom(!lens)}
          >
            <ZoomIn />
          </button>
          {preview ? (
            <Link href={"/lookbook/" + c.slug}>Open lookbook ↗</Link>
          ) : (
            <button
              aria-label="Toggle fullscreen"
              className="round"
              onClick={() =>
                document.fullscreenElement
                  ? document.exitFullscreen()
                  : stage.current?.requestFullscreen?.().catch(() => {})
              }
            >
              <Maximize />
            </button>
          )}
        </div>
        <button className="row" onClick={() => open(products[i + 4])}>
          <img width="60" src={photo(i + 4)} alt="" /> {products[i + 4].name}{" "}
          <Plus />
        </button>
        <div className="index">
          {collections.map((v, n) => (
            <button
              key={v.slug}
              aria-label={"Look " + (n + 1)}
              aria-pressed={i === n}
              onClick={() => go(n)}
            >
              <img width="42" alt="" src={photo(n)} />
            </button>
          ))}
        </div>
        <Arrows index={i} move={(d) => go(i + d)} />
      </div>
    </div>
  );
}
