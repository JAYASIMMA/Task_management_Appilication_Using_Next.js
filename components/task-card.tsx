"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { format } from "date-fns"

export function TaskCard({ task, onTaskUpdated }) {
  const [isUpdating, setIsUpdating] = useState(false)
  const [error, setError] = useState("")

  const handleStatusChange = async (newStatus) => {
    setIsUpdating(true)
    setError("")
    try {
      const response = await fetch(`/api/tasks/${task.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Failed to update task")
      }

      if (response.ok) {
        onTaskUpdated()
      }
    } catch (err) {
      console.error("[v0] Error updating task:", err)
      setError(err instanceof Error ? err.message : "Failed to update task")
    } finally {
      setIsUpdating(false)
    }
  }

  const handleDelete = async () => {
    if (confirm("Are you sure you want to delete this task?")) {
      setError("")
      try {
        const response = await fetch(`/api/tasks/${task.id}`, {
          method: "DELETE",
        })

        if (!response.ok) {
          const errorData = await response.json()
          throw new Error(errorData.error || "Failed to delete task")
        }

        if (response.ok) {
          onTaskUpdated()
        }
      } catch (err) {
        console.error("[v0] Error deleting task:", err)
        setError(err instanceof Error ? err.message : "Failed to delete task")
      }
    }
  }

  const priorityColor = {
    low: "bg-blue-100 text-blue-800",
    medium: "bg-yellow-100 text-yellow-800",
    high: "bg-red-100 text-red-800",
  }

  const statusColor = {
    todo: "bg-slate-100 text-slate-800",
    "in-progress": "bg-blue-100 text-blue-800",
    completed: "bg-green-100 text-green-800",
  }

  return (
    <Card className="p-4 bg-white border-slate-200 hover:shadow-md transition-shadow">
      {error && <div className="mb-3 p-2 bg-red-50 border border-red-200 rounded text-sm text-red-700">{error}</div>}

      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="font-semibold text-slate-900 text-lg">{task.title}</h3>
          {task.description && <p className="text-sm text-slate-600 mt-1">{task.description}</p>}
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleDelete}
          disabled={isUpdating}
          className="text-red-600 hover:text-red-700 hover:bg-red-50"
        >
          Delete
        </Button>
      </div>

      <div className="flex items-center gap-2 mb-4 flex-wrap">
        <Badge className={priorityColor[task.priority]}>{task.priority}</Badge>
        <Badge className={statusColor[task.status]}>{task.status.replace("-", " ")}</Badge>
        {task.due_date && (
          <span className="text-xs text-slate-600">Due: {format(new Date(task.due_date), "MMM dd, yyyy")}</span>
        )}
      </div>

      <div className="flex gap-2">
        {task.status !== "in-progress" && (
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleStatusChange("in-progress")}
            disabled={isUpdating}
            className="text-blue-600 border-blue-200 hover:bg-blue-50"
          >
            Start
          </Button>
        )}
        {task.status !== "completed" && (
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleStatusChange("completed")}
            disabled={isUpdating}
            className="text-green-600 border-green-200 hover:bg-green-50"
          >
            Complete
          </Button>
        )}
        {task.status === "completed" && (
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleStatusChange("todo")}
            disabled={isUpdating}
            className="text-slate-600 border-slate-200 hover:bg-slate-50"
          >
            Reopen
          </Button>
        )}
      </div>
    </Card>
  )
}
