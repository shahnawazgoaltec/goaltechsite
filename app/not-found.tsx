import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap legal">
      <h1>Page not found</h1>
      <p>That page doesn&apos;t exist.</p>
      <p><Link className="btn primary" href="/">Back home</Link></p>
    </section>
  );
}
