export default function Loading() {
  return (
    <div className="page" role="status" style={{ minHeight: "100svh" }}>
      <h1>SÉVRA</h1>
      <progress aria-label="Loading" />
    </div>
  );
}
