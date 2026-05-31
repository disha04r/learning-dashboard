"use client";

import { AlertTriangle, RefreshCw } from "lucide-react";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex items-center justify-center min-h-dvh bg-bg-base">
      <article className="max-w-md w-full mx-4 p-8 rounded-2xl border border-accent-rose/20 bg-bg-surface text-center">
        <div className="w-14 h-14 rounded-full bg-accent-rose/10 flex items-center justify-center mx-auto mb-4">
          <AlertTriangle className="w-7 h-7 text-accent-rose" />
        </div>
        <h2 className="font-display text-xl font-semibold mb-2">
          Something went wrong
        </h2>
        <p className="text-sm text-white/50 mb-6 font-body">
          {error.message || "Failed to load dashboard data. Please check your Supabase configuration."}
        </p>
        <button
          onClick={reset}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent-rose/10 hover:bg-accent-rose/20 text-accent-rose text-sm font-medium transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          Try again
        </button>
      </article>
    </div>
  );
}
