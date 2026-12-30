import ContactForm from "./ContactForm";
import { SITE } from "@/lib/content";

export default function Contact() {
  return (
    <section id="hello" style={{ paddingTop: 0 }}>
      <div className="wrap contact">
        <div>
          <h2>Say hello</h2>
          <p className="lede">Got a messy problem or a half-formed idea? Perfect. Tell us what&apos;s on your mind. No pitch, no pressure, just a good conversation.</p>
          <div className="info">
            <div><span>Email</span><strong><a href={`mailto:${SITE.email}`}>{SITE.email}</a></strong></div>
            {/* <div><span>Phone</span><strong>{SITE.phone}</strong></div> */}
            <div><span>Find us</span><strong>{SITE.address}</strong></div>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
