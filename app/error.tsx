"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="page">
      <h1>We couldn’t open this page.</h1>
      <button className="cta" onClick={reset}>
        Try again
      </button>
    </section>
  );
}
