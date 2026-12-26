# IEEE Computer Society UM Student Branch Website (2025)

Website for the 2025 committee of the IEEE Computer Society Student Branch Chapter at Universiti Malaya. It introduced the club, its committee and its events, and answered common questions from students.

**Live site:** https://ieee25.vercel.app

> This is the 2025 committee's website. It is no longer updated.

## Pages

- **Home:** club introduction, recent events and leadership
- **Events:** event list with filters and a details pop-up
- **Committee:** high committee and the six departments
- **FAQs:** searchable questions, grouped by category

## Tech used

- [Next.js 15](https://nextjs.org) (App Router) and React 19
- TypeScript
- Tailwind CSS, with [shadcn/ui](https://ui.shadcn.com) components and Lucide icons
- Hosted on Vercel

The first version was started with [v0](https://v0.dev), then redesigned and extended by the team.

## Team

**Lo Jia Keng, main developer.** Designed and built the home, events, committee and FAQ pages and the navigation bar, and handled dependencies and Vercel deployment.

**Contributors**

- Akram Hilmi: event and committee data
- Nabeel Aqeel: fixes to the events and committee pages

## Run it locally

You need [Node.js](https://nodejs.org) 20 or later and [pnpm](https://pnpm.io) 9.

```bash
git clone https://github.com/Ljkeng/IEEE-Website.git
cd IEEE-Website
pnpm install
pnpm dev
```

Then open http://localhost:3000.

Events and committee members are stored in `app/data.tsx`.
