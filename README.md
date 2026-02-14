# Smart Bookmark App

A bookmark manager with Google OAuth authentication, real-time updates across tabs, and private per-user data. Built with Next.js (App Router), Supabase, and Tailwind CSS.

## Features

- **Google OAuth only** – Sign up and log in exclusively with Google
- **Add bookmarks** – Save URLs with custom titles
- **Private bookmarks** – Each user sees only their own bookmarks (RLS enforced)
- **Real-time sync** – Changes in one tab appear instantly in other tabs
- **Delete bookmarks** – Remove your own bookmarks

## Tech Stack

- **Frontend:** Next.js 16 (App Router), Tailwind CSS
- **Backend/Database:** Supabase (Auth, Database, Realtime)

## Setup

### 1. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and create a new project
2. In **Settings → API**, copy your project URL and anon key
3. Create `.env.local` in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

### 2. Run the Database Migration

In Supabase Dashboard → **SQL Editor**, run the contents of `supabase/migrations/20240214000000_create_bookmarks.sql`.

### 3. Configure Google OAuth

1. In Supabase Dashboard → **Authentication → Providers**, enable **Google**
2. In [Google Cloud Console](https://console.cloud.google.com), create OAuth 2.0 credentials (Web application)
3. Add authorized redirect URI: `https://YOUR_PROJECT_REF.supabase.co/auth/v1/callback`
4. Add authorized JavaScript origins for local dev: `http://localhost:3000`
5. Copy Client ID and Client Secret into Supabase Google provider settings

### 4. Enable Realtime

In Supabase Dashboard → **Database → Replication**, ensure the `bookmarks` table is added to the `supabase_realtime` publication (the migration does this; verify if needed).

### 5. Install & Run

```bash
npm install
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000).

## Deployment (Vercel)

1. Push the project to a GitHub repo
2. Import the repo in [Vercel](https://vercel.com)
3. Add environment variables: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. In Google Cloud Console, add your Vercel URL to **Authorized JavaScript origins** and **Authorized redirect URIs** (Supabase callback)
5. Deploy

## Problems Encountered & Solutions

### 1. Supabase Realtime not firing in some setups

**Problem:** Realtime updates did not appear in other tabs.

**Solution:** Confirmed the `bookmarks` table is added to the `supabase_realtime` publication via `ALTER PUBLICATION supabase_realtime ADD TABLE public.bookmarks;`. Also ensured RLS policies allow the user to `SELECT` their own rows, which Realtime needs.

### 2. Middleware not refreshing auth session

**Problem:** After sign-in, the session was not reflected until a hard refresh.

**Solution:** Used `@supabase/ssr` and implemented middleware that calls `getUser()` so the session cookie is refreshed on each request. Ensured `setAll` writes cookies to the **response** object, not the request, so the browser receives the updated session.

### 3. Form action vs client-side realtime

**Problem:** Adding a bookmark with a server action did not immediately update the list in another tab.

**Solution:** Subscribed to Supabase Realtime `postgres_changes` on the `bookmarks` table. INSERT events append new bookmarks to local state. The server action handles the write; Realtime broadcasts the change to all subscribed clients.

### 4. RLS and privacy

**Problem:** Needed to ensure User A cannot see User B's bookmarks.

**Solution:** Enabled RLS on `bookmarks` and added policies: `SELECT`, `INSERT`, and `DELETE` only when `auth.uid() = user_id`. This enforces privacy at the database level.
