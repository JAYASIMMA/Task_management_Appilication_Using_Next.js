import { createClient } from "@/lib/supabase/server"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const includeCompleted = searchParams.get("includeCompleted") === "true"

    const supabase = await createClient()

    let query = supabase.from("tasks").select("*")

    if (!includeCompleted) {
      query = query.neq("status", "completed").neq("status", "archived")
    }

    const { data, error } = await query.order("created_at", { ascending: false })

    if (error) throw error

    return Response.json(data || [])
  } catch (error) {
    console.error("[v0] Error fetching tasks:", error)
    return Response.json({ error: "Failed to fetch tasks" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { title, description, priority, due_date } = body

    if (!title) {
      return Response.json({ error: "Title is required" }, { status: 400 })
    }

    const supabase = await createClient()

    const { data: task, error: taskError } = await supabase
      .from("tasks")
      .insert([
        {
          title,
          description: description || null,
          priority: priority || "medium",
          due_date: due_date || null,
          status: "todo",
        },
      ])
      .select()
      .single()

    if (taskError) throw taskError

    // Log activity
    await supabase.from("daily_activities").insert([
      {
        task_id: task.id,
        activity_type: "created",
        description: `Task "${title}" created`,
        activity_date: new Date().toISOString().split("T")[0],
      },
    ])

    return Response.json(task, { status: 201 })
  } catch (error) {
    console.error("[v0] Error creating task:", error)
    return Response.json({ error: "Failed to create task" }, { status: 500 })
  }
}
