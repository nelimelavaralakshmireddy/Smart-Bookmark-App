import Link from "next/link";

export default function AuthErrorPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-4">
      <h1 className="text-2xl font-semibold text-red-600">
        Authentication Error
      </h1>
      <p className="text-zinc-600 dark:text-zinc-400">
        Something went wrong during sign in. Please try again.
      </p>
      <Link
        href="/"
        className="rounded-lg bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700"
      >
        Return Home
      </Link>
    </div>
  );
}
