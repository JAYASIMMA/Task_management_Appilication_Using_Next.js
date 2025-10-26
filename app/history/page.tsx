"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Bell, Trash2, CheckCircle2, Clock, AlertCircle } from "lucide-react"

interface Task {
  id: string
  title: string
  description: string
  status: string
  priority: string
  created_at: string
  completed_at: string | null
  due_date: string | null
}

export default function HistoryPage() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<"all" | "completed" | "archived">("all")
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    fetchAllTasks()
  }, [])

  const fetchAllTasks = async () => {
    try {
      const response = await fetch("/api/tasks?includeCompleted=true")
      const data = await response.json()
      setTasks(data)
    } catch (error) {
      console.error("Error fetching tasks:", error)
    } finally {
      setLoading(false)
    }
  }

  const filteredTasks = tasks.filter((task) => {
    const matchesFilter =
      filter === "all" ||
      (filter === "completed" && task.status === "completed") ||
      (filter === "archived" && task.status === "archived")

    const matchesSearch =
      task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.description.toLowerCase().includes(searchTerm.toLowerCase())

    return matchesFilter && matchesSearch
  })

  const handleDeleteTask = async (taskId: string) => {
    try {
      await fetch(`/api/tasks/${taskId}`, { method: "DELETE" })
      setTasks(tasks.filter((t) => t.id !== taskId))
    } catch (error) {
      console.error("Error deleting task:", error)
    }
  }

  const handleNotifyTask = async (task: Task) => {
    if ("Notification" in window) {
      if (Notification.permission === "granted") {
        new Notification(`Task: ${task.title}`, {
          body: task.description || "No description",
          icon: "/task-icon.jpg",
          tag: task.id,
        })
      } else if (Notification.permission !== "denied") {
        const permission = await Notification.requestPermission()
        if (permission === "granted") {
          new Notification(`Task: ${task.title}`, {
            body: task.description || "No description",
            icon: "/task-icon.jpg",
            tag: task.id,
          })
        }
      }
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "low":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle2 className="w-5 h-5 text-green-600" />
      case "in_progress":
        return <Clock className="w-5 h-5 text-blue-600" />
      default:
        return <AlertCircle className="w-5 h-5 text-gray-600" />
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link href="/">
            <Button variant="outline" className="mb-4 gap-2 bg-transparent">
              <ArrowLeft className="w-4 h-4" />
              Back to Dashboard
            </Button>
          </Link>
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Task History</h1>
          <p className="text-slate-600">View and manage all your completed and archived tasks</p>
        </div>

        {/* Search and Filter */}
        <div className="mb-6 space-y-4">
          <input
            type="text"
            placeholder="Search tasks..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <div className="flex gap-2">
            {(["all", "completed", "archived"] as const).map((f) => (
              <Button
                key={f}
                onClick={() => setFilter(f)}
                variant={filter === f ? "default" : "outline"}
                className={filter === f ? "bg-blue-600 text-white" : ""}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </Button>
            ))}
          </div>
        </div>

        {/* Tasks List */}
        {loading ? (
          <div className="text-center py-12">
            <p className="text-slate-600">Loading history...</p>
          </div>
        ) : filteredTasks.length === 0 ? (
          <Card className="p-8 text-center">
            <p className="text-slate-600">No tasks found in history</p>
          </Card>
        ) : (
          <div className="space-y-4">
            {filteredTasks.map((task) => (
              <Card key={task.id} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4 flex-1">
                    {/* Status Icon */}
                    <div className="mt-1">{getStatusIcon(task.status)}</div>

                    {/* Task Content */}
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-slate-900 mb-1">{task.title}</h3>
                      <p className="text-slate-600 mb-3">{task.description}</p>

                      <div className="flex flex-wrap gap-2 items-center">
                        {/* Priority Badge */}
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-medium ${getPriorityColor(task.priority)}`}
                        >
                          {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                        </span>

                        {/* Status Badge */}
                        <span className="px-3 py-1 rounded-full text-sm font-medium bg-slate-200 text-slate-800">
                          {task.status.replace("_", " ").charAt(0).toUpperCase() + task.status.slice(1)}
                        </span>

                        {/* Dates */}
                        <span className="text-sm text-slate-500">
                          Created: {new Date(task.created_at).toLocaleDateString()}
                        </span>
                        {task.completed_at && (
                          <span className="text-sm text-green-600">
                            Completed: {new Date(task.completed_at).toLocaleDateString()}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <Button
                      onClick={() => handleNotifyTask(task)}
                      variant="outline"
                      size="sm"
                      className="gap-2"
                      title="Send notification"
                    >
                      <Bell className="w-4 h-4" />
                    </Button>
                    <Button
                      onClick={() => handleDeleteTask(task.id)}
                      variant="outline"
                      size="sm"
                      className="gap-2 text-red-600 hover:text-red-700"
                      title="Delete task"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
