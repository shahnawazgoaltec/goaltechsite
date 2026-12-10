import type { CSSProperties } from "react";
import { MIX } from "@/lib/content";

export default function Mix() {
  return (
    <section style={{ paddingTop: 0 }}>
      <div className="wrap">
        <h2>The mix</h2>
        <p className="lede">Our strength isn&apos;t one superstar. It&apos;s the blend.</p>
        <div className="mix">
          {MIX.map((m) => (
            <div key={m.title} style={{ "--c": m.color } as CSSProperties}>
              <h3>{m.title}</h3>
              <p>{m.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
