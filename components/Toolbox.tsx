import { TOOLS } from "@/lib/content";

export default function Toolbox() {
  return (
    <section style={{ paddingTop: 0 }}>
      <div className="wrap">
        <h2>Our toolbox</h2>
        <p className="lede">Tools are a means, not an identity.</p>
        <div className="tools">
          {TOOLS.map((t) => (
            <span key={t}>{t}</span>
          ))}
          <span className="any" style={{ color: "white" }}>+ whatever the problem calls for</span>
        </div>
      </div>
    </section>
  );
}
