import Link from "next/link";
export default function Missing() {
  return (
    <section className="page">
      <small>404</small>
      <h1>Page not found</h1>
      <Link className="cta" href="/">
        Return to SÉVRA
      </Link>
    </section>
  );
}
