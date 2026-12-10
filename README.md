# GoalTec site (Next.js, App Router)

    npm install
    npm run dev      # http://localhost:3000
    npm run build && npm start

- `app/` pages: `/` (page.tsx), `/privacy`, `/terms`, 404; `layout.tsx` holds navbar, footer, fonts
- `components/` one file per section (Hero, Beliefs, Work, Contact, ...)
- `lib/content.tsx` all copy, contact details and project data in one place
- `public/logos/` client logos
- TODO: contact form (`components/ContactForm.tsx`) only shows a success message; connect it to your email/backend. Replace placeholder phone in `lib/content.tsx` and the Privacy/Terms text.
