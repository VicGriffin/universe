import type React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingDown, TrendingUp } from "lucide-react"

interface StatsCardProps {
  title: string
  value: string
  description: string
  icon: React.ReactNode
  trend: "up" | "down" | "neutral"
}

export default function StatsCard({ title, value, description, icon, trend }: StatsCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <div className="flex items-center text-xs text-muted-foreground">
          {trend === "up" && <TrendingUp className="mr-1 h-3 w-3 text-green-600" />}
          {trend === "down" && <TrendingDown className="mr-1 h-3 w-3 text-red-600" />}
          <span className={trend === "up" ? "text-green-600" : trend === "down" ? "text-red-600" : ""}>
            {description}
          </span>
        </div>
      </CardContent>
    </Card>
  )
}
