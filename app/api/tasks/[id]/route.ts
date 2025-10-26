import { createClient } from "@/lib/supabase/server"

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  try {
    const body = await request.json()
    const { status } = body

    if (!status) {
      return Response.json({ error: "Status is required" }, { status: 400 })
    }

    const supabase = await createClient()

    const { data: task, error: updateError } = await supabase
      .from("tasks")
      .update({
        status,
        updated_at: new Date().toISOString(),
      })
      .eq("id", params.id)
      .select()
      .single()

    if (updateError) throw updateError

    // Log activity
    await supabase.from("daily_activities").insert([
      {
        task_id: task.id,
        activity_type: status,
        description: `Task status changed to ${status}`,
        activity_date: new Date().toISOString().split("T")[0],
      },
    ])

    return Response.json(task)
  } catch (error) {
    console.error("[v0] Error updating task:", error)
    return Response.json({ error: "Failed to update task" }, { status: 500 })
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    const supabase = await createClient()

    const { error } = await supabase.from("tasks").delete().eq("id", params.id)

    if (error) throw error

    return Response.json({ success: true })
  } catch (error) {
    console.error("[v0] Error deleting task:", error)
    return Response.json({ error: "Failed to delete task" }, { status: 500 })
  }
}
