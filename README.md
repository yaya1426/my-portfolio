# My Portfolio

A personal portfolio website: who I am, what I do, and the projects, experience, and consultations I've worked on.

Built with Next.js (App Router), TypeScript, and Tailwind CSS.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

The site runs without them, but the contact form can't send. Copy [`.env.example`](.env.example) to `.env.local` and fill it in:

- `RESEND_API_KEY`: [Resend](https://resend.com) API key
- `CONTACT_TO_EMAIL`: private inbox that receives the messages
- `CONTACT_FROM_EMAIL`: sender address
- `NEXT_PUBLIC_SITE_URL`: the live URL, set in Vercel for Production only

## Editing Content

Edit [`docs/who-am-i.md`](docs/who-am-i.md) first, then update the matching file in `data/`. Components never hold content.

## Scripts

- `npm run dev`: start the development server
- `npm run build`: build for production
- `npm start`: run the production build
- `npm run lint`: run ESLint
- `npm run agents:link`: link every agent's skills folder to `.cursor/skills` (see [`AGENTS.md`](AGENTS.md))
- `npm run agents:check`: verify those links

## Docs

- Project decisions and roadmap: [`docs/portfolio.md`](docs/portfolio.md)
- Tasks: [`docs/tasks/`](docs/tasks/)
