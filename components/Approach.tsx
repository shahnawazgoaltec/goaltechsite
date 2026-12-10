import { STEPS } from "@/lib/content";

export default function Approach() {
  return (
    <section id="approach">
      <div className="wrap">
        <h2>Less handover, more together.</h2>
        <ol className="steps">
          {STEPS.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
