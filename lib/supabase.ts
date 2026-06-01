import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import type { Course, ActivityDay } from "@/types";

export function createSupabaseServerClient() {
  const cookieStore = cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() { return cookieStore.getAll(); },
        setAll(cookiesToSet: { name: string; value: string; options?: object }[])  {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {}
        },
      },
    }
  );
}

export async function getCourses(): Promise<Course[]> {
  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase
    .from("courses")
    .select("*")
    .order("created_at", { ascending: true });

  if (error) throw new Error("Failed to fetch courses.");
  return data ?? [];
}

export async function getActivityData(): Promise<ActivityDay[]> {
  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase
    .from("learning_activity")
    .select("date, minutes_studied")
    .order("date", { ascending: true })
    .limit(84);

  if (error) throw new Error("Failed to fetch activity data.");

  return (data ?? []).map((row) => ({
    date: row.date,
    count:
      row.minutes_studied === 0 ? 0
      : row.minutes_studied < 30 ? 1
      : row.minutes_studied < 60 ? 2
      : row.minutes_studied < 90 ? 3
      : 4,
  }));
}
