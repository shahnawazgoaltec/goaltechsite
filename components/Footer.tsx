import Link from "next/link";

export default function Footer() {
  return (
    <footer>
      <style>{`
        [data-theme="light"] footer nav a:hover { text-decoration: none !important; }
      `}</style>
      <div className="wrap">
        <span>©{new Date().getFullYear()} GoalTec Solutions. Built with care.</span>
        <nav aria-label="Legal">
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </nav>
      </div>
    </footer>
  );
}
