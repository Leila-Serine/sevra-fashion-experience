"use client";
import { createContext, useContext, useState, useEffect } from "react";
import { products, Product } from "./data";
type Line = { id: number; size: string; color: string; qty: number };
type State = { lines: Line[]; saved: number[]; currency: string };
export type Panel = "Menu" | "Search" | Product | null;
const rates: Record<string, number> = { EUR: 1, USD: 1.1, GBP: 0.86, DZD: 150 };
const initial: State = { lines: [], saved: [], currency: "EUR" };
export function useSession() {
  const [data, set] = useState(initial),
    [ready, loaded] = useState(false),
    [panel, open] = useState<Panel>(null);
  useEffect(() => {
    try {
      const d: State = JSON.parse(localStorage.getItem("sevra-v1") || "null");
      if (
        d &&
        Object.hasOwn(rates, d.currency) &&
        Array.isArray(d.saved) &&
        d.saved.every((i) => products[i]?.id === i) &&
        Array.isArray(d.lines) &&
        d.lines.every(
          (l) =>
            products[l.id]?.sizes.includes(l.size) &&
            products[l.id].colors.includes(l.color) &&
            Number.isSafeInteger(l.qty) &&
            l.qty > 0,
        )
      )
        set(d);
    } catch {}
    loaded(true);
  }, []);
  useEffect(() => {
    if (ready)
      try {
        localStorage.setItem("sevra-v1", JSON.stringify(data));
      } catch {}
  }, [ready, data]);
  function add(line: Line) {
    set((d) => {
      const match = d.lines.find(
        (l) =>
          l.id === line.id && l.size === line.size && l.color === line.color,
      );
      return {
        ...d,
        lines: match
          ? d.lines.map((l) => (l === match ? { ...l, qty: l.qty + 1 } : l))
          : [...d.lines, line],
      };
    });
  }
  function save(id: number) {
    set((d) => ({
      ...d,
      saved: d.saved.includes(id)
        ? d.saved.filter((i) => i !== id)
        : [...d.saved, id],
    }));
  }
  const money = (n: number) =>
    new Intl.NumberFormat("en-GB", {
      style: "currency",
      currency: data.currency,
      maximumFractionDigits: 0,
    }).format(n * rates[data.currency]);
  return { ...data, set, panel, open, add, save, money, ready };
}
export const Context = createContext<ReturnType<typeof useSession> | null>(
  null,
);
export function useBag() {
  return useContext(Context)!;
}
