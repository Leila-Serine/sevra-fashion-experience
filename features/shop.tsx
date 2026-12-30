"use client";
import { GlassSelect } from "./GlassSelect";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Heart, Plus, Minus, X, ZoomIn } from "lucide-react";
import { products, Product, photo } from "./data";
import { useBag } from "./store";
function Save({ id }: { id: number }) {
  const { save, saved } = useBag();
  return (
    <button
      className="round glass"
      aria-label={"Save " + products[id].name}
      aria-pressed={saved.includes(id)}
      onClick={() => save(id)}
    >
      <Heart fill={saved.includes(id) ? "currentColor" : "none"} />
    </button>
  );
}
export function Grid({ items = products }: { items?: Product[] }) {
  const { open, money } = useBag();
  return (
    <div className="grid">
      {items.map((p) => (
        <article key={p.id}>
          <Link href={"/product/" + p.slug}>
            <div className="frame">
              <img loading="lazy" src={photo(p.id)} alt={p.description} />
            </div>
            <div className="line">
              {p.name}
              <span>{money(p.price)}</span>
            </div>
          </Link>
          <Save id={p.id} />
          <button
            className="round glass quick"
            aria-label={"Quick view " + p.name}
            onClick={() => open(p)}
          >
            <Plus />
          </button>
        </article>
      ))}
    </div>
  );
}
export function Details({
  product: p,
  quick = false,
}: {
  product: Product;
  quick?: boolean;
}) {
  const [size, pick] = useState(p.sizes.length === 1 ? p.sizes[0] : ""),
    [color, tint] = useState(p.color as string),
    { add, open, money } = useBag(),
    router = useRouter();
  return (
    <div className="details">
      <small>{p.collection.title}</small>
      {quick ? <h2>{p.name}</h2> : <h1>{p.name}</h1>}
      {money(p.price)}
      <p>{p.description}</p>
      {[p.colors, p.sizes].map((values, i) => (
        <fieldset key={i}>
          <legend>{i ? "Size" : "Colour"}</legend>
          {values.map((v) => (
            <button
              key={v}
              aria-pressed={(i ? size : color) === v}
              onClick={() => (i ? pick(v) : tint(v))}
            >
              {v}
            </button>
          ))}
        </fieldset>
      ))}
      {color !== p.color && (
        <p>
          Shown in {p.color}. Selected finish is {color}.
        </p>
      )}
      <div className="line">
        <button
          className="cta"
          disabled={!size}
          onClick={() => {
            add({ id: p.id, size, color, qty: 1 });
            open(null);
            router.push("/cart");
          }}
        >
          {size ? "Add to bag" : "Select a size"}
        </button>
        <Save id={p.id} />
      </div>
      {quick ? (
        <Link href={"/product/" + p.slug}>View full details ↗</Link>
      ) : (
        <>
          <details>
            <summary>Material & care</summary>
            {p.material}. {p.care}
          </details>
          <details>
            <summary>Size guide</summary>
            {p.id < 4
              ? "XS · EU 34 / S · 36 / M · 38 / L · 40 / XL · 42"
              : [
                  "Inner diameter 60 mm",
                  "28 × 16 cm",
                  "Length 185 cm",
                  "Drop 32 mm",
                ][p.id - 4]}
          </details>
        </>
      )}
    </div>
  );
}
export function ProductPage({ p }: { p: Product }) {
  const [zoom, toggle] = useState(false),
    [detail, crop] = useState(false);
  return (
    <section className="page">
      <div className="pair">
        <div>
          <button
            className={"zoom frame " + (detail ? "detailCrop" : "")}
            aria-label="Zoom image"
            aria-pressed={zoom}
            onClick={() => toggle(!zoom)}
            onPointerMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              e.currentTarget.style.setProperty(
                "--point",
                e.clientX - r.left + "px " + (e.clientY - r.top) + "px",
              );
            }}
          >
            <img src={photo(p.id)} alt={p.description} />
            <ZoomIn />
          </button>
          <fieldset>
            <button
              aria-pressed={!detail}
              onClick={() => {
                crop(false);
                toggle(false);
              }}
            >
              Full view
            </button>
            <button
              aria-pressed={detail}
              onClick={() => {
                crop(true);
                toggle(false);
              }}
            >
              Detail
            </button>
          </fieldset>
          <Link className="row" href={"/lookbook/" + p.collection.slug}>
            <img width="84" src={photo((p.id + 4) % 8)} alt="" />
            Explore the paired look ↗
          </Link>
        </div>
        <Details product={p} />
      </div>
      <h2>Wear with</h2>
      <Grid
        items={[(p.id + 4) % 8, (p.id + 1) % 4, (p.id + 2) % 4].map(
          (i) => products[i],
        )}
      />
    </section>
  );
}
export function Catalog({ wishlist = false }: { wishlist?: boolean }) {
  const { saved, ready } = useBag(),
    [q, query] = useState(""),
    [filters, set] = useState(["", "", "", ""]);
  const options = [
    products.map((p) => p.category),
    products.flatMap((p) => p.sizes),
    products.flatMap((p) => p.colors),
    ["Price low to high", "Price high to low"],
  ];
  const list = products.filter((p) =>
    wishlist
      ? saved.includes(p.id)
      : [p.name, p.material, p.color, p.category]
          .join(" ")
          .toLowerCase()
          .includes(q.toLowerCase().trim()) &&
        (!filters[0] || filters[0] === p.category) &&
        (!filters[1] || p.sizes.includes(filters[1])) &&
        (!filters[2] || p.colors.includes(filters[2])),
  );
  if (filters[3])
    list.sort(
      (a, b) => (a.price - b.price) * (filters[3].includes("low to") ? 1 : -1),
    );
  return (
    <section className="page">
      <h1>{wishlist ? "Wishlist" : "Shop the collection"}</h1>
      {!wishlist && (
        <div className="filters">
          <input
            value={q}
            onChange={(e) => query(e.target.value)}
            aria-label="Search products"
            placeholder="Search pieces"
          />
          {["Category", "Size", "Colour", "Sort"].map((name, i) => (
            <GlassSelect
              key={name}
              name={name}
              value={filters[i]}
              options={[
                { label: name, value: "" },
                ...[...new Set(options[i])].map((value) => ({
                  label: value,
                  value,
                })),
              ]}
              onChange={(value) =>
                set(filters.map((v, j) => (i === j ? value : v)))
              }
            />
          ))}
        </div>
      )}
      <Grid items={list} />
      {ready &&
        !list.length &&
        (wishlist ? (
          <Empty />
        ) : (
          <button
            onClick={() => {
              query("");
              set(["", "", "", ""]);
            }}
          >
            No matches · Clear filters
          </button>
        ))}
    </section>
  );
}
function Empty() {
  return (
    <>
      <p>No pieces selected yet.</p>
      <Link className="cta" href="/shop">
        Explore the shop
      </Link>
    </>
  );
}
export function Bag({ checkout = false }: { checkout?: boolean }) {
  const { lines, set, money, display, unit, ready } = useBag(),
    [done, finish] = useState(false);
  function change(index: number, qty: number) {
    set((d) => ({
      ...d,
      lines: d.lines
        .map((l, i) => (i === index ? { ...l, qty } : l))
        .filter((l) => l.qty > 0),
    }));
  }
  return (
    <section className="page narrow">
      <h1>{checkout ? "Demo checkout" : "Shopping bag"}</h1>
      {checkout && (
        <p>
          Portfolio demonstration. No payment, personal details or real orders.
        </p>
      )}
      {done ? (
        <div role="status">
          <h2>Demo complete</h2>
          <Link href="/collections">Explore collections</Link>
        </div>
      ) : !ready ? (
        <progress aria-label="Opening bag" />
      ) : !lines.length ? (
        <Empty />
      ) : (
        <>
          {lines.map(({ id, color, size, qty }, i) => {
            const p = products[id];
            return (
              <div className="row" key={id + size + color}>
                <Link href={"/product/" + p.slug}>
                  <img width="90" alt={p.name} src={photo(id)} />
                </Link>
                <div>
                  {p.name}
                  <p>
                    {color} / {size}
                  </p>
                  {checkout ? (
                    "× " + qty
                  ) : (
                    <div className="line">
                      <button
                        aria-label="Decrease quantity"
                        disabled={qty === 1}
                        onClick={() => change(i, qty - 1)}
                      >
                        <Minus />
                      </button>
                      {qty}
                      <button
                        aria-label="Increase quantity"
                        onClick={() => change(i, qty + 1)}
                      >
                        <Plus />
                      </button>
                      <button aria-label="Remove" onClick={() => change(i, 0)}>
                        <X />
                      </button>
                    </div>
                  )}
                </div>
                <span>{money(p.price, qty)}</span>
              </div>
            );
          })}
          <h3 className="line">
            Total{" "}
            <span>
              {display(
                lines.reduce(
                  (n, l) => n + unit(products[l.id].price) * l.qty,
                  0,
                ),
              )}
            </span>
          </h3>
          {checkout ? (
            <button
              className="cta"
              onClick={() => {
                finish(true);
                set((d) => ({ ...d, lines: [] }));
              }}
            >
              Complete demo
            </button>
          ) : (
            <Link className="cta" href="/checkout">
              Demo checkout
            </Link>
          )}
        </>
      )}
    </section>
  );
}
