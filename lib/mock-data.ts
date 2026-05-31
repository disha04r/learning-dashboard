import type { ActivityDay, UserProfile } from "@/types";

export const mockUser: UserProfile = {
  name: "Alex Chen",
  streak: 14,
  level: 12,
  xp: 3420,
  xp_next: 4000,
};

// Generate 12 weeks of mock activity data
export function generateActivityData(): ActivityDay[] {
  const days: ActivityDay[] = [];
  const now = new Date();

  for (let i = 83; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    const dayOfWeek = date.getDay();
    // Weekdays more active
    const maxCount = dayOfWeek === 0 || dayOfWeek === 6 ? 2 : 5;
    const rand = Math.random();
    const count =
      rand < 0.25 ? 0 : Math.floor(rand * maxCount) + 1;

    days.push({
      date: date.toISOString().split("T")[0],
      count,
    });
  }

  return days;
}

export const navItems = [
  { id: "dashboard", label: "Dashboard", icon: "LayoutDashboard", href: "/" },
  { id: "courses", label: "My Courses", icon: "BookOpen", href: "/courses" },
  { id: "explore", label: "Explore", icon: "Compass", href: "/explore" },
  { id: "achievements", label: "Achievements", icon: "Trophy", href: "/achievements" },
  { id: "schedule", label: "Schedule", icon: "Calendar", href: "/schedule" },
  { id: "messages", label: "Messages", icon: "MessageSquare", href: "/messages" },
];

// Fallback courses for when Supabase is not configured
export const fallbackCourses = [
  { id: "1", title: "Advanced React Patterns", progress: 75, icon_name: "Code2", created_at: new Date().toISOString() },
  { id: "2", title: "System Design Fundamentals", progress: 42, icon_name: "Server", created_at: new Date().toISOString() },
  { id: "3", title: "TypeScript Mastery", progress: 91, icon_name: "FileCode", created_at: new Date().toISOString() },
  { id: "4", title: "Node.js & APIs", progress: 28, icon_name: "Webhook", created_at: new Date().toISOString() },
];
