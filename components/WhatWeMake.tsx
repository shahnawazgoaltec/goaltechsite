import { MAKE } from "@/lib/content";

export default function WhatWeMake() {
  return (
    <section id="make" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <h2>What we make</h2>
        <div className="make">
          {MAKE.map((m) => (
            <article key={m.title}>
              <svg viewBox="0 0 48 48" aria-hidden="true">{m.icon}</svg>
              <h3>{m.title}</h3>
              <p>{m.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
