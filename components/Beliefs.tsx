import BeliefCard from "./BeliefCard";
import { BELIEFS } from "@/lib/content";

export default function Beliefs() {
  return (
    <>
      <section id="beliefs" style={{ paddingBottom: 0 }}>
        <div className="wrap"><h2>What we believe</h2></div>
      </section>
      <div className="beliefs">
        {BELIEFS.map((b) => (
          <BeliefCard key={b.title} title={b.title} text={b.text} rotate={b.rotate}>
            {b.shape}
          </BeliefCard>
        ))}
      </div>
    </>
  );
}
