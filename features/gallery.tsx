"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { collections, number, photo, products } from "./data";
import css from "./gallery.module.css";

const last = collections.length - 1;
const clamp = (n: number, max = 1) => Math.max(0, Math.min(n, max));
export default function Gallery() {
  const host = useRef<HTMLElement>(null);
  const [index, select] = useState(0);
  const current = collections[index];
  useEffect(() => {
    const el = host.current!,
      view = el.querySelector("div")!,
      room = view.querySelector<HTMLElement>("[data-room]")!;
    const rows = Array.from(room.children) as HTMLElement[];
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let active = false,
      frame = 0,
      position = 0,
      target = 0,
      x = 0,
      y = 0,
      yaw = 0,
      pitch = 0,
      previous = 0;
    function paint(now: number) {
      frame = 0;
      const dt = Math.min(64, now - previous || 16);
      previous = now;
      const step = reduce.matches ? 1 : 1 - Math.exp(-dt / 125);
      position += (target - position) * step;
      yaw += (x - yaw) * step;
      pitch += (y - pitch) * step;
      const speed = reduce.matches
        ? 0
        : Math.min(0.14, Math.abs(target - position) * 0.32);
      const eye = view.clientHeight * 1.22;
      view.style.setProperty("--eye", eye + "px");
      room.style.transform =
        "translateZ(" +
        eye +
        "px) rotateY(" +
        yaw * 3 +
        "deg) rotateX(" +
        pitch * 1.5 +
        "deg) translateZ(" +
        -eye * (1 + speed) +
        "px)";
      rows.forEach((row, i) => {
        const depth = (i - position) * 0.82;
        row.style.transform = "translateZ(" + -depth * eye + "px)";
        row.style.opacity = String(
          clamp((depth + 0.83) * 4) * clamp(1.23 - depth * 0.32),
        );
        row.style.filter =
          "brightness(" + Math.max(0.35, 1 - Math.max(0, depth) * 0.24) + ")";
      });
      select(Math.round(position));
      if (
        Math.abs(target - position) + Math.abs(x - yaw) + Math.abs(y - pitch) >
        0.0005
      )
        request();
    }
    function request() {
      if (active && !frame) frame = requestAnimationFrame(paint);
    }
    function read() {
      if (!active) return;
      const r = el.getBoundingClientRect();
      target = reduce.matches
        ? 0
        : clamp(-r.top / Math.max(1, r.height - view.clientHeight)) * last;
      request();
    }
    function move(e: PointerEvent) {
      if (e.pointerType !== "mouse" || reduce.matches) return;
      x = e.clientX / innerWidth - 0.5;
      y = 0.5 - e.clientY / innerHeight;
      request();
    }
    function reset() {
      x = y = 0;
      request();
    }
    const observer = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting;
      if (active) {
        read();
        position = target;
        previous = 0;
      } else {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    });
    observer.observe(el);
    const resize = new ResizeObserver(read);
    resize.observe(el);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", reset);
    window.addEventListener("scroll", read, { passive: true });
    reduce.addEventListener("change", read);
    return () => {
      observer.disconnect();
      resize.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", read);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", reset);
      reduce.removeEventListener("change", read);
    };
  }, []);
  function go(n: number) {
    const el = host.current!;
    const length = el.offsetHeight - el.firstElementChild!.clientHeight;
    window.scrollTo({
      top:
        scrollY +
        el.getBoundingClientRect().top +
        (clamp(n, last) * length) / last,
      behavior: "smooth",
    });
  }
  return (
    <section
      id="gallery"
      ref={host}
      className={css.gallery}
      aria-label="Spatial gallery"
    >
      <div className={css.view}>
        <div className={css.top}>
          <small>Collection gallery</small>
          <a href="#fittings">
            Skip gallery <ArrowDown />
          </a>
        </div>
        <div className={css.hall}>
          <div className={css.room} data-room="">
            {[...collections, ...collections.slice(0, 2)].map((c, row) => {
              const i = row % 4;
              return (
                <div className={css.row} key={row} inert={row !== index}>
                  <div className={css.beam} />
                  {[0, 1].map((side) => {
                    const portrait = side === i % 2;
                    const url = portrait
                      ? "/silhouette-" + i + ".webp"
                      : photo(i + 4);
                    return (
                      <div className={css.easel} key={side}>
                        <div className={css.plinth} />
                        {row === index && (
                          <Link
                            className={css.inspect}
                            prefetch={false}
                            href={
                              portrait
                                ? "/lookbook/" + c.slug
                                : "/product/" + products[i + 4].slug
                            }
                          >
                            <span>
                              {portrait ? c.title : products[i + 4].name}{" "}
                              <ArrowUpRight />
                            </span>
                          </Link>
                        )}
                        <img
                          src={url}
                          loading="lazy"
                          alt=""
                          className={portrait ? css.tall : css.detail}
                        />
                        <img
                          src={url}
                          loading="lazy"
                          alt=""
                          className={css.reflection}
                        />
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
        <div className={css.bar}>
          <div key={index} className={css.title} aria-live="polite">
            <small>Collection 0{number(index)}</small>
            <h2>
              <Link href={"/lookbook/" + current.slug}>
                {current.title} <ArrowUpRight />
              </Link>
            </h2>
          </div>
          <div className={css.controls}>
            <button
              className="round"
              aria-label="Previous collection"
              disabled={!index}
              onClick={() => go(index - 1)}
            >
              <ChevronLeft />
            </button>
            {collections.map((c, n) => (
              <button
                key={c.slug}
                aria-label={"Show " + c.title}
                aria-pressed={n === index}
                onClick={() => go(n)}
              >
                {number(n)}
              </button>
            ))}
            <button
              className="round"
              aria-label="Next collection"
              disabled={index === last}
              onClick={() => go(index + 1)}
            >
              <ChevronRight />
            </button>
          </div>
          <Link className={css.enter} href={"/lookbook/" + current.slug}>
            Open lookbook <ArrowUpRight />
          </Link>
        </div>
      </div>
      <div className={css.stills}>
        {collections.map((c, i) => (
          <Link key={c.slug} href={"/lookbook/" + c.slug}>
            <img src={"/silhouette-" + i + ".webp"} alt="" loading="lazy" />
            {c.title} <ArrowUpRight />
          </Link>
        ))}
      </div>
    </section>
  );
}
