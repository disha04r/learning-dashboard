import { getCourses } from "@/lib/supabase";
import { fallbackCourses } from "@/lib/mock-data";
import { CourseCardGrid } from "./CourseCardGrid";
import type { Course } from "@/types";

export async function CourseGrid() {
  let courses: Course[] = [];
  let usingFallback = false;

  const supabaseConfigured =
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
    !process.env.NEXT_PUBLIC_SUPABASE_URL.includes("your-project");

  if (supabaseConfigured) {
    try {
      courses = await getCourses();
    } catch (error) {
      console.warn("Supabase unavailable, using fallback data:", error);
      courses = fallbackCourses;
      usingFallback = true;
    }
  } else {
    courses = fallbackCourses;
    usingFallback = true;
  }

  return <CourseCardGrid courses={courses} usingFallback={usingFallback} />;
}
