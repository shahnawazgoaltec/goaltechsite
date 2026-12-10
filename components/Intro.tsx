export default function Intro() {
  return (
    <div className="wrap">
      <div className="intro">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="30" cy="50" r="28" fill="#121212" />
          <circle cx="70" cy="50" r="28" fill="#F5C518" style={{ mixBlendMode: "multiply" }} />
        </svg>
        <p>Great software rarely starts with a spec. It starts with a conversation, a messy problem and a few people who care enough to get it right. That&apos;s the part we love.</p>
      </div>
    </div>
  );
}
