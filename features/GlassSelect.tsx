"use client";
import { useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Check, ChevronDown } from "lucide-react";
import s from "./select.module.css";

type Option = { value: string; label: string };
export function GlassSelect({
  name,
  options,
  value,
  onChange,
  dark = false,
}: {
  name: string;
  options: Option[];
  value: string;
  onChange: (v: string) => void;
  dark?: boolean;
}) {
  const id = useId(),
    button = useRef<HTMLButtonElement>(null),
    panel = useRef<HTMLDivElement>(null);
  const [opened, setOpened] = useState<boolean | null>(null),
    open = opened === true,
    setOpen = (next: boolean) =>
      setOpened((previous) => (next || previous !== null ? next : null)),
    [active, highlight] = useState(0);
  const selected = options.findIndex((o) => o.value === value);
  const tone = dark ? s.dark : "";
  function choose(i: number) {
    onChange(options[i].value);
    setOpen(false);
    button.current?.focus({ preventScroll: true });
  }
  useLayoutEffect(() => {
    if (!open) return;
    const anchor = button.current!,
      box = panel.current!;
    function position() {
      const r = anchor.getBoundingClientRect(),
        w = document.documentElement.clientWidth,
        h = window.innerHeight;
      if (r.bottom < 0 || r.top > h) {
        setOpen(false);
        return;
      }
      const below = h - r.bottom - 18,
        above = r.top - 18,
        up = below < box.scrollHeight + 4 && above > below;
      Object.assign(box.style, {
        width: Math.min(w - 24, Math.max(r.width, dark ? 234 : 210)) + "px",
        left:
          Math.max(
            12,
            Math.min(r.left, w - 12 - Math.max(r.width, dark ? 234 : 210)),
          ) + "px",
        maxHeight: Math.max(0, up ? above : below) + "px",
        top: up ? "auto" : r.bottom + 6 + "px",
        bottom: up ? h - r.top + 6 + "px" : "auto",
        transformOrigin: up ? "bottom" : "top",
      });
    }
    function outside(e: Event) {
      if (!anchor.contains(e.target as Node) && !box.contains(e.target as Node))
        setOpen(false);
    }
    position();
    document.addEventListener("pointerdown", outside, true);
    document.addEventListener("focusin", outside, true);
    window.addEventListener("scroll", position, true);
    window.addEventListener("resize", position);
    return () => {
      document.removeEventListener("pointerdown", outside, true);
      document.removeEventListener("focusin", outside, true);
      window.removeEventListener("scroll", position, true);
      window.removeEventListener("resize", position);
    };
  }, [open, dark]);
  useLayoutEffect(() => {
    if (open)
      panel.current?.children[active]?.scrollIntoView({
        block: "nearest",
        behavior: "instant",
      });
  }, [active, open]);
  return (
    <>
      <button
        ref={button}
        type="button"
        className={s.trigger + " " + tone}
        role="combobox"
        aria-label={name}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={open ? id : undefined}
        aria-activedescendant={open ? id + "-" + active : undefined}
        onClick={() => {
          highlight(selected);
          setOpen(!open);
        }}
        onKeyDown={(e) => {
          const key = e.key;
          if (key === "Tab" || key === "Escape") {
            setOpen(false);
            return;
          }
          if (
            !["ArrowUp", "ArrowDown", "Enter", " ", "Home", "End"].includes(key)
          )
            return;
          e.preventDefault();
          if (open && (key === "Enter" || key === " ")) return choose(active);
          setOpen(true);
          highlight(
            key === "Home"
              ? 0
              : key === "End"
                ? options.length - 1
                : !open
                  ? selected
                  : Math.min(
                      options.length - 1,
                      Math.max(0, active + (key === "ArrowDown" ? 1 : -1)),
                    ),
          );
        }}
      >
        {value || name}
        <ChevronDown size={15} aria-hidden />
      </button>
      {opened !== null &&
        createPortal(
          <div
            ref={panel}
            id={id}
            role="listbox"
            aria-label={name}
            inert={!open}
            className={s.panel + " " + tone}
          >
            {options.map(({ label, value: v }, i) => (
              <div
                role="option"
                id={id + "-" + i}
                key={v}
                aria-selected={v === value}
                className={i === active ? s.active : ""}
                onPointerMove={(e) => {
                  if (e.pointerType === "mouse") highlight(i);
                }}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => choose(i)}
              >
                <span>
                  {dark && <strong>{v}</strong>}
                  {label}
                </span>
                {v === value && <Check size={16} aria-hidden />}
              </div>
            ))}
          </div>,
          document.body,
        )}
    </>
  );
}
