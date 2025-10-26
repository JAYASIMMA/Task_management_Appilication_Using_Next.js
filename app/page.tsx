"use client"

import { useState, useEffect } from "react"
import { TaskDashboard } from "@/components/task-dashboard"
import { DailyActivityTracker } from "@/components/daily-activity-tracker"
import { TaskForm } from "@/components/task-form"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { NotificationProvider } from "@/components/notification-provider"
import Link from "next/link"

export default function Home() {
  const [tasks, setTasks] = useState([])
  const [activities, setActivities] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchTasks()
    fetchActivities()
  }, [])

  const fetchTasks = async () => {
    try {
      const response = await fetch("/api/tasks")
      const data = await response.json()
      setTasks(data)
    } catch (error) {
      console.error("Error fetching tasks:", error)
    }
  }

  const fetchActivities = async () => {
    try {
      const response = await fetch("/api/activities")
      const data = await response.json()
      setActivities(data)
    } catch (error) {
      console.error("Error fetching activities:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleTaskCreated = () => {
    setShowForm(false)
    fetchTasks()
    fetchActivities()
  }

  const handleTaskUpdated = () => {
    fetchTasks()
    fetchActivities()
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <NotificationProvider />
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-bold text-slate-900 mb-2">Task Manager</h1>
            <p className="text-slate-600">Track your daily activities and manage tasks efficiently</p>
          </div>
          <Link href="/history">
            <Button variant="outline" className="gap-2 bg-transparent">
              📋 View History
            </Button>
          </Link>
        </div>

        {/* Add Task Button */}
        <div className="mb-6">
          <Button onClick={() => setShowForm(!showForm)} className="bg-blue-600 hover:bg-blue-700 text-white">
            {showForm ? "Cancel" : "+ Add New Task"}
          </Button>
        </div>

        {/* Task Form */}
        {showForm && (
          <Card className="mb-6 p-6 border-blue-200">
            <TaskForm onTaskCreated={handleTaskCreated} />
          </Card>
        )}

        {/* Main Content */}
        {loading ? (
          <div className="text-center py-12">
            <p className="text-slate-600">Loading...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Dashboard */}
            <div className="lg:col-span-2">
              <TaskDashboard tasks={tasks} onTaskUpdated={handleTaskUpdated} />
            </div>

            {/* Activity Tracker */}
            <div>
              <DailyActivityTracker activities={activities} />
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
