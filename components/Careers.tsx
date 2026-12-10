import { SITE } from "@/lib/content";

export default function Careers() {
  return (
    <section id="careers" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="careers">
          <h2>Come build with us</h2>
          <p>
            If you like learning, collaborating and doing good work without the ego, you&apos;ll probably fit right in, whether you&apos;re just starting out or a seasoned pro. Say hi at{" "}
            <a href={`mailto:${SITE.careersEmail}`}>{SITE.careersEmail}</a>.
          </p>
        </div>
      </div>
    </section>
  );
}
