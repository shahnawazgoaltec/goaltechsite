import type { ReactNode } from "react";

export default function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <section className="wrap legal">
      <h1>{title}</h1>
      <p className="updated">Last updated: {updated}</p>
      {children}
    </section>
  );
}
