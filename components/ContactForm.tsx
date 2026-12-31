"use client";

import { useState, type FormEvent } from "react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO: send the form data to your backend / email service here.
    setSent(true);
    e.currentTarget.reset();
  };

  return (
    <form onSubmit={onSubmit}>
      <label>Your name<input name="name" required autoComplete="name" /></label>
      <label>Email<input name="email" type="email" required autoComplete="email" /></label>
      <label>What are you thinking about?<textarea name="message" required placeholder="A messy problem, a half-formed idea…" /></label>
      <button className="btn" type="submit"  style={{ color: "white" }}>Let&apos;s talk</button>
      {sent && <p className="sent" role="status" style={{ display: "block" }}>Got it. We&apos;ll write back soon.</p>}
    </form>
  );
}
