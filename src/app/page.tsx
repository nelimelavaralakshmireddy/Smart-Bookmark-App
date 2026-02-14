import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/header";
import { AddBookmarkForm } from "@/components/add-bookmark-form";
import { BookmarkList } from "@/components/bookmark-list";

export default async function HomePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-6 p-4">
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">
          Smart Bookmark App
        </h1>
        <p className="text-center text-zinc-600 dark:text-zinc-400">
          Save and manage your bookmarks with real-time sync. Sign in with Google
          to get started.
        </p>
        <Link
          href="/login"
          className="rounded-lg bg-indigo-600 px-6 py-3 font-medium text-white transition hover:bg-indigo-700"
        >
          Sign in with Google
        </Link>
      </div>
    );
  }

  const { data: bookmarks } = await supabase
    .from("bookmarks")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  return (
    <div className="flex min-h-screen flex-col">
      <Header
        userEmail={user.email}
        userAvatar={user.user_metadata?.avatar_url}
      />
      <main className="mx-auto w-full max-w-2xl flex-1 p-4">
        <section className="mb-8">
          <h2 className="mb-4 text-lg font-semibold">Add a Bookmark</h2>
          <AddBookmarkForm />
        </section>
        <section>
          <h2 className="mb-4 text-lg font-semibold">Your Bookmarks</h2>
          <BookmarkList initialBookmarks={bookmarks ?? []} />
        </section>
      </main>
    </div>
  );
}
