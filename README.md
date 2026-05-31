# LearnOS — Next-Gen Learning Dashboard

A futuristic, highly animated student dashboard built with Next.js 14 App Router, Supabase, Framer Motion, and Tailwind CSS.

![Dashboard Preview](https://placeholder-for-screenshot.png)

## Tech Stack

| Tool | Purpose |
|---|---|
| **Next.js 14** (App Router) | Framework with Server Components & Suspense |
| **Supabase** | PostgreSQL database + `@supabase/ssr` |
| **Tailwind CSS** | Utility-first styling |
| **Framer Motion** | Spring-physics animations |
| **Lucide React** | Icon system |
| **TypeScript** | Full type safety |

---

## Architecture

### Server / Client Component Split

The key architectural decision is keeping data-fetching on the server while animation logic lives on the client.

```
app/dashboard/page.tsx          ← Server Component (no "use client")
  └── <Sidebar />               ← "use client" (interactive nav state)
  └── <HeroTile />              ← "use client" (Framer Motion animations)
  └── <StatsRail />             ← "use client" (animated counters)
  └── <Suspense fallback={<CourseSkeleton />}>
        └── <CourseGrid />      ← Server Component (async, fetches Supabase)
              └── <CourseCardGrid courses={...} /> ← "use client" (animations)
  └── <ActivityTile />          ← "use client" (animated contribution graph)
```

**Why this split?** `CourseGrid` is an `async` Server Component that `await`s the Supabase query before streaming HTML to the client. The `Suspense` boundary shows skeleton loaders during this fetch. Once data is ready, the `CourseCardGrid` client component hydrates and triggers Framer Motion entrance animations.

### Animation Philosophy

- **Staggered entrance**: `BentoCard` uses `delay: index * 0.08` so tiles cascade in sequentially.
- **Spring physics**: All hover and entrance transitions use `type: "spring"` with `stiffness: 300, damping: 20`.
- **Zero layout shifts**: All animations use only `transform` (scale, translateY) and `opacity`. No width/height/margin changes during animation.
- **Sidebar active pill**: Uses `layoutId="sidebar-active-pill"` for smooth shared-layout transitions when switching nav items.
- **Progress bars**: Animate from `width: 0` to the fetched value using a spring easing curve on mount.

### Supabase Security

- The Supabase client is created server-side in `lib/supabase.ts` using `@supabase/ssr`.
- **Anon key** is safe to expose publicly (it's scoped to Row Level Security policies).
- **Never use the `service_role` key** on the client.
- RLS is enabled on `courses` with a public read policy (suitable for demo; restrict to `auth.uid()` in production).
- Environment variables are loaded via `.env.local` and **never committed** (see `.gitignore`).

---

## Getting Started

### 1. Clone & Install

```bash
git clone https://github.com/your-username/learning-dashboard
cd learning-dashboard
npm install
```

### 2. Set Up Supabase

1. Create a free project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** and run the contents of `supabase-seed.sql`
3. Copy your project URL and anon key from **Settings → API**

### 3. Configure Environment

```bash
cp .env.example .env.local
# Edit .env.local with your Supabase credentials
```

### 4. Run

```bash
npm run dev
# Open http://localhost:3000
```

> **Note**: The app ships with fallback mock data. If Supabase isn't configured, courses render from `lib/mock-data.ts` with a small banner indicating demo mode. No crashes, no empty states.

---

## Deployment (Vercel)

1. Push to GitHub
2. Import the repo in [vercel.com](https://vercel.com)
3. Add environment variables in **Project Settings → Environment Variables**:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy 🚀

---

## Project Structure

```
├── app/
│   ├── layout.tsx              # Root layout with fonts
│   ├── globals.css             # Tailwind + custom CSS
│   ├── page.tsx                # Redirects to /dashboard
│   └── dashboard/
│       ├── page.tsx            # Main dashboard (Server Component)
│       ├── loading.tsx         # Full-page skeleton (Next.js loading convention)
│       └── error.tsx           # Error boundary with retry
├── components/
│   ├── layout/
│   │   └── Sidebar.tsx         # Collapsible nav with Framer Motion layoutId
│   ├── tiles/
│   │   ├── HeroTile.tsx        # Greeting + XP bar
│   │   ├── StatsRail.tsx       # Weekly stats grid
│   │   ├── CourseGrid.tsx      # Async Server Component (Supabase fetch)
│   │   ├── CourseCardGrid.tsx  # Client component (animated cards)
│   │   └── ActivityTile.tsx    # Contribution graph
│   └── ui/
│       ├── BentoCard.tsx       # Reusable animated card wrapper
│       ├── AnimatedProgressBar.tsx
│       └── Skeletons.tsx       # Loading skeletons
├── lib/
│   ├── supabase.ts             # Server-side Supabase client + getCourses()
│   ├── mock-data.ts            # Fallback data + activity generator
│   └── utils.ts                # cn() utility
├── types/
│   └── index.ts                # TypeScript interfaces
├── supabase-seed.sql           # Database schema + seed data
├── .env.example                # Required env vars (no secrets)
└── README.md
```

---

## Challenges & Decisions

**1. Server/Client boundary for animations**
Framer Motion requires `"use client"`. The solution is a two-layer pattern: a Server Component fetches data and passes it as props to a Client Component that handles all animation logic. This preserves RSC streaming benefits while enabling rich animations.

**2. Graceful Supabase degradation**
Rather than crashing when Supabase isn't configured (e.g., during CI or early development), `CourseGrid` detects missing env vars and falls back to `mock-data.ts`. This makes the app demo-ready out of the box.

**3. Layout shifts**
Skeleton loaders match the exact dimensions of the loaded content, preventing reflow. All hover animations use `transform: scale()` which doesn't affect document flow.

**4. Responsive sidebar**
Three breakpoints use different navigation patterns: full labeled sidebar (lg+), icon-only sidebar (md), and bottom nav bar (mobile) — each re-uses the same `navItems` array with different layouts.
