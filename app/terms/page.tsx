import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { SITE } from "@/lib/content";

export const metadata: Metadata = { title: "Terms | GoalTec Solutions" };

export default function TermsPage() {
  return (
    <LegalPage title="Terms" updated="December 2026">
        <style>{`
        [data-theme="dark"] nav a:hover { color: #FFE58A; }
        [data-theme="light"] footer nav a:hover { text-decoration: none !important; }
        a[href^="mailto:"]:hover { text-decoration: none !important; }
      `}</style>
      <h2>Using this site</h2>
      <p>The content here is general information about our services. It is not professional advice for your situation.</p>

      <h2>Ownership</h2>
      <p>The text, design and logo belong to Advanced Analytics unless stated otherwise. Please ask before reusing them.</p>

      
      <h2>Working with us</h2>
      <p>Any project is governed by its own written agreement, not by this page.</p>
      
      
      <h2>Contact</h2>
      <p>
        Questions about these terms can go to <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
      </p>
    </LegalPage>
  );
}
