import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { SITE } from "@/lib/content";

export const metadata: Metadata = { title: "Terms | GoalTec" };

export default function TermsPage() {
  return (
    <LegalPage title="Terms" updated="December 2026">
      <p>This is placeholder text. Have it reviewed and replaced with your actual terms before launch.</p>
      <h2>Using this site</h2>
      <p>The content on this site is provided for general information about GoalTec Solutions and may change without notice.</p>
      <h2>Intellectual property</h2>
      <p>Site content, branding and design belong to GoalTec Solutions unless stated otherwise.</p>
      <h2>Contact</h2>
      <p>
        Questions about these terms? Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
      </p>
    </LegalPage>
  );
}
