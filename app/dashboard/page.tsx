import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Bell, Calendar, Globe, MessageSquare, Search, Settings, Users } from "lucide-react"
import DashboardHeader from "@/components/dashboard-header"
import PostCard from "@/components/post-card"
import ClusterCard from "@/components/cluster-card"
import EventCard from "@/components/event-card"

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <DashboardHeader />
      <div className="flex flex-1">
        {/* Sidebar */}
        <div className="hidden lg:flex w-64 flex-col border-r bg-white">
          <div className="flex flex-col gap-1 p-4">
            <Link href="/dashboard" className="flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-blue-900">
              <Globe className="h-5 w-5" />
              <span className="text-sm font-medium">Feed</span>
            </Link>
            <Link
              href="/explore"
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-gray-700 hover:bg-gray-100"
            >
              <Search className="h-5 w-5" />
              <span className="text-sm font-medium">Explore</span>
            </Link>
            <Link
              href="/clusters"
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-gray-700 hover:bg-gray-100"
            >
              <Users className="h-5 w-5" />
              <span className="text-sm font-medium">Clusters</span>
            </Link>
            <Link
              href="/events"
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-gray-700 hover:bg-gray-100"
            >
              <Calendar className="h-5 w-5" />
              <span className="text-sm font-medium">Events</span>
            </Link>
            <Link
              href="/messages"
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-gray-700 hover:bg-gray-100"
            >
              <MessageSquare className="h-5 w-5" />
              <span className="text-sm font-medium">Messages</span>
            </Link>
            <Link
              href="/notifications"
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-gray-700 hover:bg-gray-100"
            >
              <Bell className="h-5 w-5" />
              <span className="text-sm font-medium">Notifications</span>
            </Link>
            <Link
              href="/settings"
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-gray-700 hover:bg-gray-100"
            >
              <Settings className="h-5 w-5" />
              <span className="text-sm font-medium">Settings</span>
            </Link>
          </div>
          <div className="mt-auto p-4 border-t">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
                <span className="text-sm font-medium text-blue-700">JD</span>
              </div>
              <div>
                <div className="font-medium">John Doe</div>
                <div className="text-xs text-gray-500">Computer Science, UoN</div>
              </div>
            </div>
          </div>
        </div>
        {/* Main content */}
        <div className="flex-1 bg-gray-50">
          <main className="container py-6">
            <Tabs defaultValue="feed" className="w-full">
              <div className="flex items-center justify-between mb-6">
                <TabsList>
                  <TabsTrigger value="feed">Feed</TabsTrigger>
                  <TabsTrigger value="trending">Trending</TabsTrigger>
                  <TabsTrigger value="university">University</TabsTrigger>
                </TabsList>
                <Button>Create Post</Button>
              </div>
              <TabsContent value="feed" className="space-y-6">
                <div className="grid gap-6 md:grid-cols-3">
                  <div className="md:col-span-2 space-y-6">
                    <PostCard
                      author="Sarah Johnson"
                      authorRole="Computer Science, UoN"
                      timeAgo="2 hours ago"
                      content="Just finished my final project for the semester! So excited to share what I've learned about machine learning algorithms. Anyone else working on ML projects?"
                      likes={24}
                      comments={8}
                    />
                    <PostCard
                      author="Michael Omondi"
                      authorRole="Business Administration, JKUAT"
                      timeAgo="5 hours ago"
                      content="Our business club is hosting a networking event next week. Great opportunity to meet industry professionals and fellow students interested in entrepreneurship!"
                      likes={42}
                      comments={15}
                    />
                    <PostCard
                      author="Amina Hassan"
                      authorRole="Engineering, KU"
                      timeAgo="1 day ago"
                      content="Looking for study partners for the upcoming calculus exam. We're meeting at the library on Thursday at 4pm. Comment if you're interested!"
                      likes={18}
                      comments={12}
                    />
                  </div>
                  <div className="space-y-6">
                    <Card>
                      <CardHeader>
                        <CardTitle>Upcoming Events</CardTitle>
                        <CardDescription>Events you might be interested in</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <EventCard title="Tech Hackathon 2025" date="Mar 15, 2025" location="Main Campus" />
                        <EventCard title="Career Fair" date="Mar 22, 2025" location="Business School" />
                        <Link href="/events" className="text-sm text-blue-600 hover:underline block text-center mt-2">
                          View all events
                        </Link>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader>
                        <CardTitle>Suggested Clusters</CardTitle>
                        <CardDescription>Groups you might want to join</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <ClusterCard name="Web Development Club" members={128} />
                        <ClusterCard name="Photography Society" members={95} />
                        <ClusterCard name="Debate Team" members={42} />
                        <Link href="/clusters" className="text-sm text-blue-600 hover:underline block text-center mt-2">
                          Explore more clusters
                        </Link>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="trending">
                <div className="grid gap-6 md:grid-cols-3">
                  <div className="md:col-span-2 space-y-6">
                    <PostCard
                      author="David Mwangi"
                      authorRole="Computer Engineering, JKUAT"
                      timeAgo="1 day ago"
                      content="Just launched my first mobile app! It's a study planner designed specifically for university students. Would love your feedback!"
                      likes={156}
                      comments={42}
                    />
                    <PostCard
                      author="Lucy Wambui"
                      authorRole="Medicine, UoN"
                      timeAgo="2 days ago"
                      content="Our medical students association is organizing a blood donation drive next week. Please support this important cause!"
                      likes={98}
                      comments={27}
                    />
                  </div>
                  <div className="space-y-6">
                    <Card>
                      <CardHeader>
                        <CardTitle>Trending Topics</CardTitle>
                        <CardDescription>Popular discussions across universities</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          <div className="rounded-lg bg-gray-100 px-3 py-2">
                            <div className="font-medium">#TechInnovation</div>
                            <div className="text-xs text-gray-500">1,245 posts</div>
                          </div>
                          <div className="rounded-lg bg-gray-100 px-3 py-2">
                            <div className="font-medium">#CareerAdvice</div>
                            <div className="text-xs text-gray-500">982 posts</div>
                          </div>
                          <div className="rounded-lg bg-gray-100 px-3 py-2">
                            <div className="font-medium">#StudyAbroad</div>
                            <div className="text-xs text-gray-500">756 posts</div>
                          </div>
                          <div className="rounded-lg bg-gray-100 px-3 py-2">
                            <div className="font-medium">#Internships</div>
                            <div className="text-xs text-gray-500">621 posts</div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="university">
                <div className="grid gap-6 md:grid-cols-3">
                  <div className="md:col-span-2 space-y-6">
                    <PostCard
                      author="University of Nairobi"
                      authorRole="Official Account"
                      timeAgo="3 hours ago"
                      content="Reminder: Registration for the next semester begins next week. Make sure to clear any outstanding fees before registration."
                      likes={87}
                      comments={32}
                    />
                    <PostCard
                      author="Student Council"
                      authorRole="UoN"
                      timeAgo="1 day ago"
                      content="The results for the student council elections are in! Congratulations to all the newly elected representatives. Looking forward to serving the student body."
                      likes={124}
                      comments={56}
                    />
                  </div>
                  <div className="space-y-6">
                    <Card>
                      <CardHeader>
                        <CardTitle>University Announcements</CardTitle>
                        <CardDescription>Important updates from your university</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="rounded-lg border p-3">
                          <div className="font-medium">Library Hours Extended</div>
                          <div className="text-sm text-gray-500">
                            The main library will remain open until midnight during exam week.
                          </div>
                        </div>
                        <div className="rounded-lg border p-3">
                          <div className="font-medium">New Course Offerings</div>
                          <div className="text-sm text-gray-500">
                            Check the updated course catalog for new electives next semester.
                          </div>
                        </div>
                        <div className="rounded-lg border p-3">
                          <div className="font-medium">Campus Maintenance</div>
                          <div className="text-sm text-gray-500">
                            The west wing of the science building will be closed for renovations next week.
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </main>
        </div>
      </div>
    </div>
  )
}
