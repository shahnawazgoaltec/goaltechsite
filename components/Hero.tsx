import { HERO_WORDS } from "@/lib/content";

const CLASSES = ["a", "b", "c", "d"];

export default function Hero() {
  return (
    <section className="wrap hero">
      <div>
        <h1>Let&apos;s build something that actually fits.</h1>
        <p>We&apos;re a studio of engineers, designers and AI tinkerers who would rather build with you than just for you.</p>
        <div className="ctas">
          <a className="btn primary" href="#hello">Say hello</a>
          <a className="btn" href="#beliefs">See how we think</a>
        </div>
      </div>
      <div className="puzzle" aria-label="Words we live by">
        {HERO_WORDS.map((w, i) => (
          <div key={w} className={`pc ${CLASSES[i]}`}>{w}</div>
        ))}
      </div>
    </section>
  );
}
