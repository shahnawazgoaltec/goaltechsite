"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import { PROJECTS } from "@/lib/content";

const col = (c: string) => ({ "--c": c }) as CSSProperties;

export default function Work() {
  const [active, setActive] = useState(PROJECTS[0].id);

  return (
    <section id="work" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <h2>Work we&apos;re proud of</h2>
        <div className="tabs" role="tablist">
          {PROJECTS.map((p) => (
            <button
              key={p.id}
              id={`tab-${p.id}`}
              role="tab"
              aria-selected={active === p.id}
              aria-controls={p.id}
              onClick={() => setActive(p.id)}
            >
              {p.tab}
            </button>
          ))}
        </div>
        {PROJECTS.map((p) => (
          <div key={p.id} className={`panel${active === p.id ? " on" : ""}`} id={p.id} role="tabpanel" aria-labelledby={`tab-${p.id}`}>
            <h3>{p.title}</h3>
            <div className="cols">
              <div><h4 style={col("var(--sun)")}>Where it started</h4><p>{p.started}</p></div>
              <div><h4 style={col("var(--mint)")}>What we did together</h4><p>{p.did}</p></div>
              <div><h4 style={col("var(--cobalt)")}>Where it is now</h4><p>{p.now}</p></div>
            </div>
          </div>
        ))}
        {/* <div className="logos">
          <span>Teams we&apos;ve built with</span>
          <div className="chip">
            <Image src="/logos/dydon-ai.png" alt="DydonAI" width={181} height={28} style={{ height: 28, width: "auto" }} />
          </div>
          <div className="chip"><span className="rg">ResumeGenius</span></div>
        </div> */}
      </div>
    </section>
  );
}
