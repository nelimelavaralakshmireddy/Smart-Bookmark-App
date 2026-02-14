"use client";

import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import Image from "next/image";

type HeaderProps = {
  userEmail?: string | null;
  userAvatar?: string | null;
};

export function Header({ userEmail, userAvatar }: HeaderProps) {
  const router = useRouter();

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.refresh();
    router.push("/");
  }

  return (
    <header className="flex items-center justify-between border-b border-zinc-200 px-4 py-3 dark:border-zinc-700">
      <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
        Smart Bookmark
      </h1>
      <div className="flex items-center gap-4">
        {userAvatar && (
          <Image
            src={userAvatar}
            alt="Avatar"
            width={32}
            height={32}
            className="rounded-full"
          />
        )}
        {userEmail && (
          <span className="text-sm text-zinc-600 dark:text-zinc-400">
            {userEmail}
          </span>
        )}
        <button
          onClick={handleSignOut}
          className="rounded-lg px-3 py-1.5 text-sm font-medium text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800"
        >
          Sign out
        </button>
      </div>
    </header>
  );
}
