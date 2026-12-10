import { TESTIMONIALS } from "@/lib/content";

export default function Testimonials() {
  return (
    <section style={{ paddingTop: 0 }}>
      <div className="wrap">
        <h2>In their words</h2>
        <div className="quotes">
          {TESTIMONIALS.map((t) => (
            <blockquote key={t.name}>
              <p>&ldquo;{t.quote}&rdquo;</p>
              <cite><strong>{t.name}</strong><br />{t.role}</cite>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
