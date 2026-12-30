"use client";
import { useEffect, useRef } from "react";
export default function Scene({
  material = -1,
  paused = false,
}: {
  material?: number;
  paused?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = ref.current!,
      media = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false,
      live = false,
      dispose: (() => void) | undefined;
    function sync() {
      const run = visible && !media.matches && !paused && !document.hidden;
      if (!run) {
        live = false;
        dispose?.();
        dispose = undefined;
      } else if (!live) {
        live = true;
        import("./render")
          .then(({ render }) => {
            if (live && !dispose) dispose = render(host, material);
          })
          .catch(() => {});
      }
    }
    const observer = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      sync();
    });
    observer.observe(host);
    media.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      live = false;
      observer.disconnect();
      media.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      dispose?.();
    };
  }, [material, paused]);
  return (
    <div ref={ref} className={"scene finish" + material} aria-hidden="true">
      <img
        srcSet={
          material < 0 ? "/form-small.webp 1024w, /form.webp 1672w" : undefined
        }
        sizes="(max-width:680px) 120vw, 100vw"
        src={
          material < 0 || material === 3
            ? "/form.webp"
            : "/" + [0, 4, 2, 0, 4, 6][material] + ".webp"
        }
        fetchPriority={material < 0 ? "high" : "low"}
        alt=""
      />
    </div>
  );
}
