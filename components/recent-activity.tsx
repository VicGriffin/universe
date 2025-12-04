import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const activities = [
  {
    id: 1,
    user: "Sarah Johnson",
    action: "reported a post",
    time: "2 minutes ago",
    priority: "high",
  },
  {
    id: 2,
    user: "Michael Omondi",
    action: "created new cluster",
    time: "15 minutes ago",
    priority: "medium",
  },
  {
    id: 3,
    user: "Amina Hassan",
    action: "requested event approval",
    time: "1 hour ago",
    priority: "medium",
  },
  {
    id: 4,
    user: "David Mwangi",
    action: "appealed account suspension",
    time: "2 hours ago",
    priority: "high",
  },
  {
    id: 5,
    user: "Lucy Wambui",
    action: "reported spam cluster",
    time: "3 hours ago",
    priority: "low",
  },
]

export default function RecentActivity() {
  return (
    <div className="space-y-4">
      {activities.map((activity) => (
        <div key={activity.id} className="flex items-center space-x-4">
          <Avatar className="h-8 w-8">
            <AvatarFallback className="text-xs">
              {activity.user
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 space-y-1">
            <p className="text-sm font-medium leading-none">{activity.user}</p>
            <p className="text-sm text-muted-foreground">{activity.action}</p>
          </div>
          <div className="flex flex-col items-end space-y-1">
            <div className="text-xs text-muted-foreground">{activity.time}</div>
            <div
              className={`text-xs px-2 py-1 rounded-full ${
                activity.priority === "high"
                  ? "bg-red-100 text-red-600"
                  : activity.priority === "medium"
                    ? "bg-amber-100 text-amber-600"
                    : "bg-gray-100 text-gray-600"
              }`}
            >
              {activity.priority}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
