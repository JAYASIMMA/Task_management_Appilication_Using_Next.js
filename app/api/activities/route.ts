import { createClient } from "@/lib/supabase/server"

export async function GET() {
  try {
    const supabase = await createClient()

    const { data, error } = await supabase
      .from("daily_activities")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(100)

    if (error) throw error

    return Response.json(data || [])
  } catch (error) {
    console.error("[v0] Error fetching activities:", error)
    return Response.json({ error: "Failed to fetch activities" }, { status: 500 })
  }
}
