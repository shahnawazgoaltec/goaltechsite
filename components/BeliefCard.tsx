"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type Props = { title: string; text: string; rotate: string; children: ReactNode };

export default function BeliefCard({ title, text, rotate, children }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <article ref={ref} className={`belief${inView ? " in" : ""}`}>
      <div className="txt">
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
      <svg className="shape" viewBox="0 0 100 100" style={{ "--r": rotate } as CSSProperties} aria-hidden="true">
        {children}
      </svg>
    </article>
  );
}
