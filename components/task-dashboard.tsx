"use client"

import { useState } from "react"
import { TaskCard } from "./task-card"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function TaskDashboard({ tasks, onTaskUpdated }) {
  const [filter, setFilter] = useState("all")

  const todoTasks = tasks.filter((t) => t.status === "todo")
  const inProgressTasks = tasks.filter((t) => t.status === "in-progress")
  const completedTasks = tasks.filter((t) => t.status === "completed")

  const getFilteredTasks = () => {
    switch (filter) {
      case "todo":
        return todoTasks
      case "in-progress":
        return inProgressTasks
      case "completed":
        return completedTasks
      default:
        return tasks
    }
  }

  const filteredTasks = getFilteredTasks()

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="p-4 bg-white border-slate-200">
          <div className="text-sm text-slate-600 mb-1">To Do</div>
          <div className="text-3xl font-bold text-slate-900">{todoTasks.length}</div>
        </Card>
        <Card className="p-4 bg-white border-slate-200">
          <div className="text-sm text-slate-600 mb-1">In Progress</div>
          <div className="text-3xl font-bold text-blue-600">{inProgressTasks.length}</div>
        </Card>
        <Card className="p-4 bg-white border-slate-200">
          <div className="text-sm text-slate-600 mb-1">Completed</div>
          <div className="text-3xl font-bold text-green-600">{completedTasks.length}</div>
        </Card>
      </div>

      {/* Tasks by Status */}
      <Card className="p-6 bg-white border-slate-200">
        <Tabs defaultValue="all" onValueChange={setFilter}>
          <TabsList className="grid w-full grid-cols-4 mb-6">
            <TabsTrigger value="all">All ({tasks.length})</TabsTrigger>
            <TabsTrigger value="todo">To Do ({todoTasks.length})</TabsTrigger>
            <TabsTrigger value="in-progress">In Progress ({inProgressTasks.length})</TabsTrigger>
            <TabsTrigger value="completed">Completed ({completedTasks.length})</TabsTrigger>
          </TabsList>

          <TabsContent value={filter} className="space-y-3">
            {filteredTasks.length === 0 ? (
              <div className="text-center py-8 text-slate-500">No tasks in this category</div>
            ) : (
              filteredTasks.map((task) => <TaskCard key={task.id} task={task} onTaskUpdated={onTaskUpdated} />)
            )}
          </TabsContent>
        </Tabs>
      </Card>
    </div>
  )
}
