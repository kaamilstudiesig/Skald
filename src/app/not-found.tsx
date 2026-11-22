import Link from "next/link";

export default function NotFound() {
  return (
    <section data-snap className="sk-screen sk-inner tone-ink">
      <div className="sk-wrap">
        <p className="sk-kicker">404</p>
        <h1 className="sk-h1 sk-display" style={{ fontSize: "clamp(56px, 9vw, 140px)", lineHeight: 0.9 }}>
          This page isn’t in the saga.
        </h1>
        <p className="sk-lede">The link may be old, or the page has moved.</p>
        <div style={{ marginTop: 34 }}>
          <Link href="/" className="sk-btn sk-btn--plain">
            Back to the home page
          </Link>
        </div>
      </div>
    </section>
  );
}
