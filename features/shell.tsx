"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Heart, ShoppingBag, Menu, X, ArrowUp } from "lucide-react";
import { useRef, useLayoutEffect, useState } from "react";
import { Context, useSession, useBag } from "./store";
import { Details } from "./shop";
import { products, photo } from "./data";
const nav = {
  Collections: "/collections",
  Lookbook: "/lookbook/fluid-form",
  Shop: "/shop",
  Journal: "/journal",
  About: "/about",
};
function Drawer() {
  const { panel, open, money } = useBag(),
    dialog = useRef<HTMLDialogElement>(null),
    [q, query] = useState("");
  useLayoutEffect(() => {
    const trigger = document.activeElement;
    const el = dialog.current!;
    el.showModal();
    return () => {
      el.close();
      if (trigger instanceof HTMLElement && trigger.isConnected)
        trigger.focus({ preventScroll: true });
    };
  }, []);
  const matches = products.filter((p) =>
    [p.name, p.material, p.color, p.category]
      .join(" ")
      .toLowerCase()
      .includes(q.trim().toLowerCase()),
  );
  return (
    <dialog
      ref={dialog}
      aria-label={typeof panel === "string" ? panel : "Quick view"}
      onCancel={() => open(null)}
      onClick={(e) => {
        if (e.target === dialog.current || (e.target as Element).closest("a"))
          open(null);
      }}
    >
      <div className="drawer">
        <button
          className="round close"
          aria-label="Close"
          onClick={() => open(null)}
        >
          <X />
        </button>
        {panel === "Menu" ? (
          <nav>
            {Object.entries({
              ...nav,
              Wishlist: "/wishlist",
              Contact: "/contact",
            }).map(([name, url]) => (
              <Link key={url} href={url}>
                {name}
              </Link>
            ))}
          </nav>
        ) : panel === "Search" ? (
          <>
            <h2>Search</h2>
            <input
              autoFocus
              placeholder="Search pieces and materials"
              aria-label="Search pieces"
              value={q}
              onChange={(e) => query(e.target.value)}
            />
            {matches.map((p) => (
              <Link className="row" href={"/product/" + p.slug} key={p.id}>
                <img width="68" src={photo(p.id)} alt="" />
                {p.name}
                <span>{money(p.price)}</span>
              </Link>
            ))}
            {!matches.length && <p>No matches. Try silk or leather.</p>}
          </>
        ) : (
          panel && (
            <>
              <img
                className="square"
                src={photo(panel.id)}
                alt={panel.description}
              />
              <Details product={panel} quick />
            </>
          )
        )}
      </div>
    </dialog>
  );
}
export function Shell({ children }: { children: React.ReactNode }) {
  const state = useSession(),
    { open, lines, panel, set, currency } = state,
    path = usePathname(),
    count = lines.reduce((n, l) => n + l.qty, 0);
  return (
    <Context.Provider value={state}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header>
        <button
          aria-label="Menu"
          className="mobile"
          onClick={() => open("Menu")}
        >
          <Menu />
        </button>
        <Link className="brand" href="/">
          SÉVRA
        </Link>
        <nav className="glass">
          {Object.entries(nav).map(([label, url]) => (
            <Link
              key={url}
              aria-current={
                path.startsWith("/" + url.split("/")[1]) ? "page" : undefined
              }
              href={url}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="tools">
          <button aria-label="Search" onClick={() => open("Search")}>
            <Search />
          </button>
          <Link aria-label="Wishlist" href="/wishlist">
            <Heart />
          </Link>
          <Link aria-label={"Bag (" + count + ")"} href="/cart">
            <ShoppingBag />
            {count > 0 && <b aria-live="polite">{count}</b>}
          </Link>
        </div>
      </header>
      <main id="main" key={path.startsWith("/lookbook/") ? "look" : path}>
        {children}
      </main>
      <footer>
        <Link className="brand" href="/">
          SÉVRA
        </Link>
        <div className="line">
          <Link href="/contact">Contact</Link>
          <Link href="/wishlist">Wishlist</Link>
          <select
            aria-label="Display currency"
            value={currency}
            onChange={(e) => set((d) => ({ ...d, currency: e.target.value }))}
          >
            <option>EUR</option>
            <option>USD</option>
            <option>GBP</option>
            <option>DZD</option>
          </select>
          <a href="#main" aria-label="Back to top">
            <ArrowUp />
          </a>
        </div>
        <p>A fictional fashion house by WELSE</p>
        <p>Lookbook concept adapted from Obverse Fashion Lookbook</p>
      </footer>
      {panel && <Drawer />}
    </Context.Provider>
  );
}
