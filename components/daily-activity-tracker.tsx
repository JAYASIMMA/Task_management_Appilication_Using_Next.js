"use client"

import { Card } from "@/components/ui/card"
import { format } from "date-fns"

export function DailyActivityTracker({ activities }) {
  const groupedActivities = (activities || []).reduce((acc, activity) => {
    const activityDate = activity.activity_date || activity.created_at
    const date = format(new Date(activityDate), "MMM dd, yyyy")
    if (!acc[date]) {
      acc[date] = []
    }
    acc[date].push(activity)
    return acc
  }, {})

  const sortedDates = Object.keys(groupedActivities).sort((a, b) => {
    return new Date(b).getTime() - new Date(a).getTime()
  })

  return (
    <Card className="p-6 bg-white border-slate-200 h-fit sticky top-6">
      <h2 className="text-xl font-bold text-slate-900 mb-4">Today's Activity</h2>

      {sortedDates.length === 0 ? (
        <div className="text-center py-8 text-slate-500">No activities yet</div>
      ) : (
        <div className="space-y-4 max-h-96 overflow-y-auto">
          {sortedDates.slice(0, 5).map((date) => (
            <div key={date}>
              <h3 className="text-sm font-semibold text-slate-700 mb-2">{date}</h3>
              <div className="space-y-2">
                {groupedActivities[date].map((activity) => (
                  <div key={activity.id} className="text-xs bg-slate-50 p-2 rounded border border-slate-200">
                    <div className="font-medium text-slate-900 capitalize">{activity.activity_type}</div>
                    <div className="text-slate-600 mt-1">{activity.description}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Summary Stats */}
      <div className="mt-6 pt-6 border-t border-slate-200">
        <div className="text-sm text-slate-600 mb-2">Total Activities</div>
        <div className="text-2xl font-bold text-slate-900">{activities?.length || 0}</div>
      </div>
    </Card>
  )
}
