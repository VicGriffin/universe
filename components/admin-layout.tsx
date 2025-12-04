import type React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { BarChart3, Bell, Calendar, Flag, Globe, Home, MessageSquare, Settings, Users, Users2 } from "lucide-react"

interface AdminLayoutProps {
  children: React.ReactNode
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <div className="hidden lg:flex w-64 flex-col border-r bg-white">
        <div className="flex items-center gap-2 p-6 border-b">
          <Globe className="h-6 w-6 text-blue-700" />
          <span className="text-xl font-bold text-blue-700">Universe</span>
          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full ml-2">Admin</span>
        </div>
        <nav className="flex-1 p-4">
          <div className="space-y-1">
            <Link href="/admin" className="flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-blue-900">
              <Home className="h-4 w-4" />
              <span className="text-sm font-medium">Dashboard</span>
            </Link>
            <Link
              href="/admin/users"
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-gray-700 hover:bg-gray-100"
            >
              <Users className="h-4 w-4" />
              <span className="text-sm font-medium">Users</span>
            </Link>
            <Link
              href="/admin/posts"
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-gray-700 hover:bg-gray-100"
            >
              <MessageSquare className="h-4 w-4" />
              <span className="text-sm font-medium">Posts</span>
            </Link>
            <Link
              href="/admin/events"
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-gray-700 hover:bg-gray-100"
            >
              <Calendar className="h-4 w-4" />
              <span className="text-sm font-medium">Events</span>
            </Link>
            <Link
              href="/admin/reports"
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-gray-700 hover:bg-gray-100"
            >
              <Flag className="h-4 w-4" />
              <span className="text-sm font-medium">Reports</span>
              <span className="ml-auto bg-red-100 text-red-600 text-xs px-2 py-1 rounded-full">23</span>
            </Link>
            <Link
              href="/admin/clusters"
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-gray-700 hover:bg-gray-100"
            >
              <Users2 className="h-4 w-4" />
              <span className="text-sm font-medium">Clusters</span>
            </Link>
            <Link
              href="/admin/analytics"
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-gray-700 hover:bg-gray-100"
            >
              <BarChart3 className="h-4 w-4" />
              <span className="text-sm font-medium">Analytics</span>
            </Link>
            <Link
              href="/admin/settings"
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-gray-700 hover:bg-gray-100"
            >
              <Settings className="h-4 w-4" />
              <span className="text-sm font-medium">Settings</span>
            </Link>
          </div>
        </nav>
        <div className="p-4 border-t">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100">
              <span className="text-sm font-medium text-blue-700">AD</span>
            </div>
            <div>
              <div className="text-sm font-medium">Admin User</div>
              <div className="text-xs text-gray-500">Super Admin</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="border-b bg-white p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" className="lg:hidden">
                <Home className="h-6 w-6" />
              </Button>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-[10px] font-medium text-white">
                  3
                </span>
              </Button>
              <Link href="/" className="text-sm text-blue-600 hover:underline">
                View Site
              </Link>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-6 bg-gray-50">{children}</main>
      </div>
    </div>
  )
}
