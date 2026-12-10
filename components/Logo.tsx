import Link from "next/link";

export default function Logo() {
  return (
    <Link className="gt-logo" href="/" aria-label="GoalTec Solutions, home">
      <span className="word" aria-hidden="true">
        <span className="gold">G</span>
        <svg viewBox="0 0 40 40">
          <defs>
            <linearGradient id="gtg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#FFE58A" />
              <stop offset=".5" stopColor="#F5C518" />
              <stop offset="1" stopColor="#C8900A" />
            </linearGradient>
          </defs>
          <circle cx="18" cy="22" r="15" fill="none" stroke="url(#gtg)" strokeWidth="5" />
          <circle cx="18" cy="22" r="7.5" fill="none" stroke="url(#gtg)" strokeWidth="4" />
          <circle cx="18" cy="22" r="3.2" fill="#C8900A" />
          <path d="M18 22 31 9" stroke="#D9A20F" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M28 5 34 2 33 7 38 6 35 12 29 12Z" fill="#F5C518" />
        </svg>
        <span className="ink">al</span>
        <span className="gold">T</span>
        <span className="ink">ec</span>
      </span>
      <small aria-hidden="true">SOLUTIONS</small>
    </Link>
  );
}
