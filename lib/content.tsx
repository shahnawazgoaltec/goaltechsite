import type { ReactNode } from "react";

export const SITE = {
  name: "GoalTec Solutions",
  email: "info@goaltec.solutions",
  careersEmail: "careers@goaltec.solutions",
  //phone: "+00 0000 000000",
  address: "623, Krishna Business Center, Vijay Nagar, Indore",
};

export const NAV_LINKS = [
  { href: "/#beliefs", label: "Beliefs" },
  { href: "/#approach", label: "Approach" },
  { href: "/#make", label: "What we make" },
  { href: "/#work", label: "Work" },
  { href: "/#careers", label: "Careers" },
];

export const HERO_WORDS = ["Curious.", "Collaborative.", "Craft-minded.", "Flexible."];

export const BELIEFS: { title: string; text: string; rotate: string; shape: ReactNode }[] = [
  {
    title: "Build with, not just for.",
    text: "Your team knows your world. We bring the tools. The best ideas show up when both sit at the same table.",
    rotate: "90deg",
    shape: (
      <>
        <path d="M0 50A50 50 0 0 1 50 0v50z" fill="#F5C518" />
        <path d="M50 50h50a50 50 0 0 1-50 50z" fill="#FFEBA8" />
        <circle cx="75" cy="25" r="20" fill="#fff" />
      </>
    ),
  },
  {
    title: "Fit beats fashion.",
    text: "The right technology is the one that suits your problem, not the one that's trending or the one we happen to know. If it needs something new, we'll learn it.",
    rotate: "-45deg",
    shape: (
      <>
        <rect x="10" y="10" width="80" height="80" rx="20" fill="#121212" />
        <circle cx="50" cy="50" r="22" fill="#F5C518" />
      </>
    ),
  },
  {
    title: "Curiosity is a skill.",
    text: "We ask a lot of questions, try things early and change our minds when we learn something better.",
    rotate: "180deg",
    shape: (
      <>
        <path d="M50 0a50 50 0 0 1 0 100z" fill="#121212" />
        <path d="M50 25a25 25 0 0 0 0 50z" fill="#D9A20F" />
      </>
    ),
  },
  {
    title: "Plain talk.",
    text: "No jargon walls, no hiding behind process. Honest updates, honest opinions, and sometimes an honest “you don't need this.”",
    rotate: "12deg",
    shape: (
      <path
        d="M10 15h80a10 10 0 0 1 10 10v40a10 10 0 0 1-10 10H40L18 92V75h-8A10 10 0 0 1 0 65V25a10 10 0 0 1 10-10z"
        fill="#fff"
      />
    ),
  },
  {
    title: "Craft over noise.",
    text: "Clean code, thoughtful design, and details that hold up when real people use the thing.",
    rotate: "45deg",
    shape: (
      <>
        <rect x="5" y="5" width="42" height="42" rx="10" fill="#F5C518" />
        <rect x="53" y="5" width="42" height="42" rx="21" fill="#FFEBA8" />
        <rect x="5" y="53" width="42" height="42" rx="21" fill="#D9A20F" />
        <rect x="53" y="53" width="42" height="42" rx="10" fill="#121212" />
      </>
    ),
  },
  {
    title: "People before pipelines.",
    text: "We care about the relationship as much as the release. Good work comes from trust, and trust comes from showing up.",
    rotate: "-20deg",
    shape: (
      <>
        <circle cx="35" cy="40" r="25" fill="#121212" />
        <circle cx="65" cy="60" r="25" fill="#fff" />
      </>
    ),
  },
];

export const STEPS = [
  { title: "Listen", text: "We start by understanding people, context and the real problem behind the brief." },
  { title: "Sketch out loud", text: "Rough ideas, quick prototypes and open debate before anything gets set in stone." },
  { title: "Build in the open", text: "You see work in progress, not a big reveal. Feedback is welcome at any point." },
  { title: "Ship and learn", text: "We launch, watch how it's actually used, and tune it." },
  { title: "Stay close", text: "We don't vanish after go-live. We're around as things grow and change." },
];

// Black in light theme, white in dark theme
const inkStyle = (
  <style>{`
    .icon-ink { fill: #121212; }
    [data-theme="dark"] .icon-ink { fill: #fff; }
    [data-theme="dark"] nav a:hover { color: #FFE58A; }
    [data-theme="dark"] #approach li::before { background: #f5c518; color: #000; }
    a[href^="mailto:"]:hover { text-decoration: none !important; }
  `}</style>
);

export const MAKE: { title: string; text: string; icon: ReactNode }[] = [
  {
    title: "Products people enjoy using",
    text: "Web and digital products shaped around real users, from first sketch to polished interface, with design and engineering working as one.",
    icon: (
      <>
        {inkStyle}
        <path d="M0 24A24 24 0 0 1 24 0v24z" className="icon-ink" />
        <circle cx="36" cy="36" r="12" fill="#F5C518" />
      </>
    ),
  },
  {
    title: "Software that quietly runs the business",
    text: "Internal tools, platforms and integrations that remove friction and keep work moving. Built on solid full-stack foundations in Java and Python.",
    icon: (
      <>
        {inkStyle}
        <rect width="22" height="22" rx="6" fill="#FFEBA8" />
        <rect x="26" y="26" width="22" height="22" rx="6" className="icon-ink" />
      </>
    ),
  },
  {
    title: "Intelligence, where it helps",
    text: "Practical AI and machine learning: smarter search, predictions, automation and assistants, used where they genuinely add value and left out where they don't.",
    icon: (
      <>
        <circle cx="24" cy="24" r="24" fill="#D9A20F" />
        <circle cx="24" cy="24" r="10" fill="#fff" />
      </>
    ),
  },
  {
    title: "Old systems, new life",
    text: "Modernising and connecting what you already have, gradually and without drama.",
    icon: (
      <>
        {inkStyle}
        <path d="M24 0a24 24 0 0 1 0 48z" fill="#F5C518" />
        <path d="M24 48a24 24 0 0 1 0-48v12a12 12 0 0 0 0 24z" className="icon-ink" />
      </>
    ),
  },
  {
    title: "A thinking partner for tech decisions",
    text: "Unsure what to build, or how? We'll help you shape the idea, weigh the options and find a sensible first step.",
    icon: (
      <path
        d="M6 4h36a6 6 0 0 1 6 6v20a6 6 0 0 1-6 6H18L8 46V36H6a6 6 0 0 1-6-6V10a6 6 0 0 1 6-6z"
        fill="#FFEBA8"
      />
    ),
  },
];

export const TOOLS = [
  "Java", "Spring Boot", "Python", "Django", "FastAPI", "React / Next.js", "Vue / Nuxt",
  "Postgres", "MongoDB", "Redis", "AWS", "Azure", "AI/ML libraries",
];

export const MIX = [
  { color: "var(--pink)", title: "Energy meets experience", text: "Fresh, restless curiosity sits next to hard-won judgement, and each makes the other better." },
  { color: "var(--sun)", title: "Design, code and data in the same room", text: "Designers, engineers and AI specialists work side by side, so ideas don't get lost in handoffs." },
  { color: "var(--mint)", title: "Always learning, openly", text: "Nobody here pretends to know everything. We share what we learn and pick up new skills when a project needs them." },
  { color: "var(--pink)", title: "Easy to talk to", text: "Direct, friendly and low on ego. That's how the best work gets made." },
];

export const PROJECTS = [
  {
    id: "p1",
    tab: "ESG platform for banks",
    title: "From the first MVP to a platform banks rely on",
    started: "Our German partner had promising ideas for helping banks assess sustainability and ESG risk and wanted to test them before betting big.",
    did: "We joined early and built MVPs for several ideas. When demos began winning over real users, we turned the strongest into a robust, production-ready product.",
    now: "Banks across Germany, Switzerland, Austria and France use it today. We're still alongside our partner, supporting and growing it.",
  },
  {
    id: "p2",
    tab: "AI CV builder",
    title: "Making job applications easier",
    started: "Writing a strong CV and cover letter is hard. The idea was to use AI to make it easier, faster and more personal.",
    did: "We joined at the idea stage and shaped the product through several rounds of iteration, balancing what AI can do with an experience that feels simple and friendly.",
    now: "A living product that gets better with each round of learning and feedback, and it's still growing.",
  },
  {
    id: "p3",
    tab: "Real estate workflows",
    title: "Giving real estate agents their time back",
    started: "Agents juggle leads, listings, follow-ups and paperwork across scattered tools, and much of the day goes to repetitive admin.",
    did: "We built a platform around the workflows agents actually use, with tools that automate routine steps so agents can focus on clients.",
    now: "In active use and still expanding, with new automation added as agents' needs evolve.",
  },
];

export const TESTIMONIALS = [
  { quote: "GoalTec delivered an exceptional AI-driven compliance system that transformed our operations. Their technical expertise and commitment to quality truly set them apart.", name: "Sarah Johnson", role: "CTO • DydonAI" },
  { quote: "Working with GoalTec was a smooth experience from start to finish. They understood our complex requirements and delivered a robust solution that exceeded our expectations.", name: "Mark Williams", role: "Project Manager • Sainsbury" },
  { quote: "GoalTec helped us build our e-commerce platform from the ground up. Their attention to detail and responsive communication made the entire process seamless.", name: "Jennifer Lee", role: "CEO • LoveMeBeauty" },
];