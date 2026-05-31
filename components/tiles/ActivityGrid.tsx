import { getActivityData } from "@/lib/supabase";
import { generateActivityData } from "@/lib/mock-data";
import { ActivityTile } from "./ActivityTile";

export async function ActivityGrid() {
  let activityData;

  const supabaseConfigured =
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    !process.env.NEXT_PUBLIC_SUPABASE_URL.includes("your-project");

  if (supabaseConfigured) {
    try {
      activityData = await getActivityData();
    } catch {
      activityData = generateActivityData();
    }
  } else {
    activityData = generateActivityData();
  }

  return <ActivityTile activityData={activityData} />;
}
