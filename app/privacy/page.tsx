import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { SITE } from "@/lib/content";

export const metadata: Metadata = { title: "Privacy | GoalTec" };

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy" updated="December 2026">
      <p>This is placeholder text. Have it reviewed and replaced with your actual privacy policy before launch.</p>
      <h2>What we collect</h2>
      <p>When you use the contact form we receive your name, email address and message so we can reply to you.</p>
      <h2>How we use it</h2>
      <p>We use your details only to respond to your enquiry. We do not sell your personal information.</p>
      <h2>Your choices</h2>
      <p>
        To ask what we hold about you, or to have it deleted, write to <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
      </p>
    </LegalPage>
  );
}
