import { Suspense } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { HeroTile } from "@/components/tiles/HeroTile";
import { ActivityGrid } from "@/components/tiles/ActivityGrid";
import { StatsRail } from "@/components/tiles/StatsRail";
import { CourseGrid } from "@/components/tiles/CourseGrid";
import { CourseSkeleton, ActivitySkeleton } from "@/components/ui/Skeletons";
import { CommandPalette } from "@/components/ui/CommandPalette";
import { mockUser } from "@/lib/mock-data";

// Greeting computed server-side — no hydration mismatch possible
function getServerGreeting(): { text: string; emoji: string } {
  const hour = new Date().getHours();
  if (hour < 12) return { text: "Good morning", emoji: "☀️" };
  if (hour < 17) return { text: "Good afternoon", emoji: "🌤️" };
  return { text: "Good evening", emoji: "🌙" };
}

export default function DashboardPage() {
  const greeting = getServerGreeting();

  return (
    <div className="flex min-h-dvh bg-bg-base">
      <Sidebar />

      <main className="flex-1 min-w-0 overflow-y-auto">
        <div className="fixed inset-0 pointer-events-none"
          style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
          aria-hidden="true" />
        <div className="fixed top-0 left-1/4 w-96 h-96 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%)", filter: "blur(40px)" }}
          aria-hidden="true" />
        <div className="fixed bottom-1/4 right-1/4 w-80 h-80 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(0,212,255,0.04) 0%, transparent 70%)", filter: "blur(40px)" }}
          aria-hidden="true" />

        <div className="relative z-10 p-4 md:p-6 lg:p-8 max-w-7xl mx-auto">
          <div className="flex justify-end mb-4">
            <CommandPalette />
          </div>

          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-auto" aria-label="Dashboard overview">
            <div className="lg:col-span-2">
              {/* Pass server-computed greeting — no hydration risk */}
              <HeroTile user={mockUser} greeting={greeting} />
            </div>
            <div className="lg:col-span-1">
              <StatsRail user={mockUser} />
            </div>
            <div className="lg:col-span-2">
              <Suspense fallback={<CourseSkeleton />}>
                <CourseGrid />
              </Suspense>
            </div>
            <div className="lg:col-span-1">
              <Suspense fallback={<ActivitySkeleton />}>
                <ActivityGrid />
              </Suspense>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
