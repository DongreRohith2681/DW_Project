# MindfulTech – Student Digital Wellness Hub

MindfulTech is a modern, responsive, student-focused digital wellness resource hub. It helps students discover, compare and use practical digital wellness tools instead of simply browsing a collection of external links.

Built with **React.js, Vite, TypeScript, Tailwind CSS v4, shadcn/ui, React Router DOM, Framer Motion, Lucide React, React Hook Form, Zod and Recharts**. Supabase PostgreSQL powers feedback, suggestions and media submissions.

## Features

### Core Pages
- **Home** – Hero section, featured wellness resources, benefits, categories, how the platform works, student survey results and footer links.
- **Resource Explorer** – Searchable library of digital wellness tools grouped into Screen Time Management, Focus and Productivity, Notification Management, Sleep and Bedtime Routines, and Privacy and Digital Safety.
- **Resource Details** – Verified information including pricing, platforms, privacy requirements, accessibility, advantages, limitations and official source links.
- **Compare Tools** – Side-by-side comparison cards and tables for up to four resources.
- **Digital Wellness Assessment** – Ten-question educational self-assessment scored out of fifty with personalised recommendations and CSV export.
- **Setup Guides** – Step-by-step guides for Android Digital Wellbeing, Windows Focus Sessions and browser distraction blockers.
- **Student Feedback** – Rate resources, share experiences, suggest tools and report issues.
- **Media Gallery** – Submit videos, animations, app screenshots and infographics with admin approval moderation.
- **About** – Project objectives, resource selection and verification process.

### Key Functionality
- Responsive navigation with mobile menu
- Resource search, category/platform/pricing filters
- Side-by-side comparison cards and tables
- Interactive wellness assessment with reverse scoring
- Assessment results export to Excel-compatible CSV
- Form validation with Zod and React Hook Form
- Framer Motion page transitions and hover animations
- Privacy-safe illustrative screenshots with alt text and captions
- Supabase integration for feedback, suggestions and media submissions
- Admin approval before media is publicly displayed

## Tech Stack

- **Frontend:** React, Vite, TypeScript, Tailwind CSS v4, shadcn/ui, React Router DOM, Framer Motion, Lucide React, React Hook Form, Zod, Recharts
- **Backend/Database:** Supabase PostgreSQL
- **Deployment:** Vercel, Netlify, Cloudflare Pages or any static host

## Project Structure

```
src/
├── components/
│   ├── common/
│   ├── layout/
│   ├── home/
│   ├── resources/
│   ├── assessment/
│   ├── guides/
│   ├── feedback/
│   └── gallery/
├── pages/
│   ├── Home.tsx
│   ├── Resources.tsx
│   ├── ResourceDetails.tsx
│   ├── Compare.tsx
│   ├── Assessment.tsx
│   ├── Guides.tsx
│   ├── GuideDetails.tsx
│   ├── Feedback.tsx
│   ├── Gallery.tsx
│   ├── SurveyResults.tsx
│   ├── UsabilityTesting.tsx
│   └── About.tsx
├── hooks/
├── services/
│   ├── supabase.ts
│   ├── resourceService.ts
│   └── feedbackService.ts
├── data/
│   └── resources.ts
├── types/
├── utils/
└── lib/
```

## Getting Started

### Prerequisites
- Node.js 18 or newer
- npm

### Install Dependencies

```bash
cd client
npm install
```

### Run Development Server

```bash
npm run dev
```

The app will start on `http://localhost:5173` (or another available port).

