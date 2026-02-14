"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export type Bookmark = {
  id: string;
  user_id: string;
  title: string;
  url: string;
  created_at: string;
};

export async function addBookmark(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return { error: "You must be logged in to add bookmarks" };
  }

  const title = formData.get("title") as string;
  const url = formData.get("url") as string;

  if (!title?.trim() || !url?.trim()) {
    return { error: "Title and URL are required" };
  }

  // Ensure URL has a protocol
  const normalizedUrl = url.startsWith("http") ? url : `https://${url}`;

  const { error } = await supabase.from("bookmarks").insert({
    user_id: user.id,
    title: title.trim(),
    url: normalizedUrl,
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/");
  return { success: true };
}

export async function deleteBookmark(id: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return { error: "You must be logged in to delete bookmarks" };
  }

  const { error } = await supabase
    .from("bookmarks")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/");
  return { success: true };
}
