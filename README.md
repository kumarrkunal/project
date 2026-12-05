# Task Hub

A simple task manager built with Next.js (App Router), TypeScript and Tailwind CSS.

Features: create, edit, complete and delete tasks; title, notes, due date, priority (Low/Med/High) and tag; views for All, Today, Upcoming and Completed; search by title; sort by due date or priority; responsive and keyboard-accessible.

> **Data is stored per browser (localStorage) and is not synced across devices.** Clearing site data removes your tasks.

## Local setup

Requires Node.js 18.17+ (20 recommended).

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
npm start        # serve the production build
```

No environment variables are required (`.env.example` is only a placeholder for later).

## Push to GitHub

1. Create an empty repository on GitHub (no README/licence), e.g. `task-hub`.
2. From inside this folder:

```bash
git init
git add .
git commit -m "Initial commit: Task Hub"
git branch -M main
git remote add origin https://github.com/<your-username>/task-hub.git
git push -u origin main
```

## Deploy on Vercel

1. Sign in at vercel.com and choose **Add New... > Project**.
2. Import the GitHub repository. Vercel detects Next.js automatically.
3. Leave the defaults (build command `next build`) and click **Deploy**.
4. Every push to `main` redeploys automatically.

## Upgrading the storage

All persistence goes through `lib/storage.ts`, which exports two async functions:

```ts
loadTasks(): Promise<Task[]>
saveTasks(tasks: Task[]): Promise<void>
```

To move to Vercel Postgres or Supabase:

1. Add the provider and create a `tasks` table with columns matching `lib/types.ts` (`id`, `title`, `notes`, `due_date`, `priority`, `tag`, `completed`, `created_at`, plus a `user_id` once you add auth).
2. Add secrets to Vercel project settings and a local `.env.local` (see `.env.example`). Never commit them.
3. Add server-side access (Route Handlers or Server Actions), since database credentials must not reach the browser.
4. Re-implement `loadTasks`/`saveTasks` to call them. For finer-grained writes, extend the module with `createTask`, `updateTask` and `deleteTask`, and update `components/TaskApp.tsx` to use them instead of saving the whole list.
5. Optionally write a one-off import that reads the existing localStorage key (`task-hub:tasks:v1`) and uploads it.

## License

MIT
