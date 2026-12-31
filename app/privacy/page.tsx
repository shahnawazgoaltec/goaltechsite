import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { SITE } from "@/lib/content";

export const metadata: Metadata = { title: "Privacy | GoalTec Solutions" };

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy" updated="December 2026">
      <style>{`
        [data-theme="dark"] nav a:hover { color: #FFE58A; }
        [data-theme="light"] footer nav a:hover { text-decoration: none !important; }
        a[href^="mailto:"]:hover { text-decoration: none !important; }
      `}</style>
      <h2>What we collect</h2>
      <p>If you use the contact form, we receive the name, email address and message you enter.</p>
      <h2>How we use it</h2>
      <p>We use it to reply to you and to discuss possible work.</p>
      <h2>Cookies</h2>
      <p>This site sets no advertising or analytics cookies. An unsent message is kept in your own browser tab until you send it or close the tab.</p>
      <h2>Your choices</h2>
      <p>
        To see, correct or delete what you sent us, write to <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
      </p>
    </LegalPage>
  );
}