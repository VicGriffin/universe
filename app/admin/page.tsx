import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Activity, AlertTriangle, MessageSquare, TrendingUp, Users } from "lucide-react"
import AdminLayout from "@/components/admin-layout"
import StatsCard from "@/components/stats-card"
import ActivityChart from "@/components/activity-chart"
import RecentActivity from "@/components/recent-activity"

export default function AdminDashboard() {
  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here's what's happening on Universe today.</p>
        </div>

        {/* Stats Overview */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatsCard
            title="Total Users"
            value="12,847"
            description="+180 from last month"
            icon={<Users className="h-4 w-4" />}
            trend="up"
          />
          <StatsCard
            title="Active Clusters"
            value="342"
            description="+12 from last month"
            icon={<Users className="h-4 w-4" />}
            trend="up"
          />
          <StatsCard
            title="Posts Today"
            value="1,429"
            description="+201 from yesterday"
            icon={<MessageSquare className="h-4 w-4" />}
            trend="up"
          />
          <StatsCard
            title="Pending Reports"
            value="23"
            description="5 high priority"
            icon={<AlertTriangle className="h-4 w-4" />}
            trend="neutral"
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
          <Card className="col-span-4">
            <CardHeader>
              <CardTitle>Platform Activity</CardTitle>
              <CardDescription>Daily active users and content creation over the last 30 days</CardDescription>
            </CardHeader>
            <CardContent className="pl-2">
              <ActivityChart />
            </CardContent>
          </Card>
          <Card className="col-span-3">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Latest actions requiring admin attention</CardDescription>
            </CardHeader>
            <CardContent>
              <RecentActivity />
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">University Breakdown</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mr-2"></div>
                  <div className="flex-1">University of Nairobi</div>
                  <div className="text-sm text-muted-foreground">4,521 users</div>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                  <div className="flex-1">JKUAT</div>
                  <div className="text-sm text-muted-foreground">3,247 users</div>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-blue-400 rounded-full mr-2"></div>
                  <div className="flex-1">Kenyatta University</div>
                  <div className="text-sm text-muted-foreground">2,891 users</div>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-blue-300 rounded-full mr-2"></div>
                  <div className="flex-1">Mount Kenya University</div>
                  <div className="text-sm text-muted-foreground">1,654 users</div>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-blue-200 rounded-full mr-2"></div>
                  <div className="flex-1">Other Universities</div>
                  <div className="text-sm text-muted-foreground">534 users</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Quick Actions</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                  <div>
                    <div className="font-medium text-red-900">Pending Reports</div>
                    <div className="text-sm text-red-600">23 reports need review</div>
                  </div>
                  <div className="text-2xl font-bold text-red-600">23</div>
                </div>
                <div className="flex items-center justify-between p-3 bg-amber-50 rounded-lg">
                  <div>
                    <div className="font-medium text-amber-900">Event Approvals</div>
                    <div className="text-sm text-amber-600">8 events pending approval</div>
                  </div>
                  <div className="text-2xl font-bold text-amber-600">8</div>
                </div>
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <div>
                    <div className="font-medium text-blue-900">New Clusters</div>
                    <div className="text-sm text-blue-600">5 clusters awaiting review</div>
                  </div>
                  <div className="text-2xl font-bold text-blue-600">5</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}
