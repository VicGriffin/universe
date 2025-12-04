import type React from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, MapPin, Plus, Search, Users } from "lucide-react"
import DashboardHeader from "@/components/dashboard-header"

export default function EventsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <DashboardHeader />
      <div className="container py-6">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Events</h1>
            <p className="text-gray-500">Discover and create events happening around your campus</p>
          </div>
          <Button>
            <Plus className="mr-2 h-4 w-4" /> Create Event
          </Button>
        </div>

        <div className="relative mb-8">
          <Search className="absolute left-3 top-3 h-5 w-5 text-gray-500" />
          <Input type="search" placeholder="Search events..." className="w-full pl-10 py-6 text-lg" />
        </div>

        <Tabs defaultValue="upcoming" className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
            <TabsTrigger value="my-events">My Events</TabsTrigger>
            <TabsTrigger value="past">Past</TabsTrigger>
          </TabsList>

          <TabsContent value="upcoming" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <EventDetailCard
                title="Tech Hackathon 2025"
                description="A 48-hour coding competition to build innovative solutions for real-world problems."
                date="Mar 15-17, 2025"
                time="9:00 AM - 5:00 PM"
                location="Main Campus, Computer Science Building"
                attendees={86}
                category="Technology"
              />
              <EventDetailCard
                title="Career Fair"
                description="Meet recruiters from top companies and explore job opportunities."
                date="Mar 22, 2025"
                time="10:00 AM - 4:00 PM"
                location="Business School, Main Hall"
                attendees={215}
                category="Career"
              />
              <EventDetailCard
                title="Research Symposium"
                description="Showcase your research and learn from other students and faculty."
                date="Apr 5, 2025"
                time="1:00 PM - 6:00 PM"
                location="Science Complex, Auditorium"
                attendees={124}
                category="Academic"
              />
              <EventDetailCard
                title="Cultural Festival"
                description="Celebrate diversity with food, music, and performances from different cultures."
                date="Apr 12, 2025"
                time="11:00 AM - 8:00 PM"
                location="University Grounds"
                attendees={350}
                category="Social"
              />
              <EventDetailCard
                title="Entrepreneurship Workshop"
                description="Learn how to start and grow your own business from successful entrepreneurs."
                date="Apr 18, 2025"
                time="2:00 PM - 5:00 PM"
                location="Business School, Room 203"
                attendees={78}
                category="Career"
              />
              <EventDetailCard
                title="Sports Tournament"
                description="Compete in various sports and represent your department or club."
                date="Apr 25-26, 2025"
                time="9:00 AM - 6:00 PM"
                location="University Sports Complex"
                attendees={192}
                category="Sports"
              />
            </div>
          </TabsContent>

          <TabsContent value="my-events" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <EventDetailCard
                title="Study Group: Final Exams"
                description="Prepare for final exams with fellow Computer Science students."
                date="May 1, 2025"
                time="3:00 PM - 7:00 PM"
                location="Library, Study Room 4"
                attendees={12}
                category="Academic"
                isOrganizer={true}
              />
              <EventDetailCard
                title="Web Development Workshop"
                description="Learn modern web development techniques and frameworks."
                date="Apr 8, 2025"
                time="4:00 PM - 6:00 PM"
                location="Computer Science Building, Lab 2"
                attendees={34}
                category="Technology"
                isAttending={true}
              />
            </div>
          </TabsContent>

          <TabsContent value="past" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <EventDetailCard
                title="Orientation Week"
                description="Welcome event for new students to get familiar with the university."
                date="Jan 15-19, 2025"
                time="9:00 AM - 4:00 PM"
                location="Various Locations"
                attendees={450}
                category="Social"
                isPast={true}
              />
              <EventDetailCard
                title="AI Conference"
                description="Explore the latest advancements in artificial intelligence."
                date="Feb 10, 2025"
                time="10:00 AM - 5:00 PM"
                location="Computer Science Building, Auditorium"
                attendees={168}
                category="Technology"
                isPast={true}
              />
              <EventDetailCard
                title="Alumni Networking Night"
                description="Connect with alumni and learn about career opportunities."
                date="Feb 22, 2025"
                time="6:00 PM - 9:00 PM"
                location="Business School, Main Hall"
                attendees={210}
                category="Career"
                isPast={true}
              />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

interface EventDetailCardProps {
  title: string
  description: string
  date: string
  time: string
  location: string
  attendees: number
  category: string
  isOrganizer?: boolean
  isAttending?: boolean
  isPast?: boolean
}

function EventDetailCard({
  title,
  description,
  date,
  time,
  location,
  attendees,
  category,
  isOrganizer,
  isAttending,
  isPast,
}: EventDetailCardProps) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="mb-4">
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-bold text-lg">{title}</h3>
            <div className="rounded-full bg-blue-100 px-2 py-1 text-xs font-medium text-blue-700">{category}</div>
          </div>
          <p className="text-gray-600 text-sm mb-4">{description}</p>
          <div className="space-y-2 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span>{date}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>{time}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              <span>{location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              <span>{attendees} attending</span>
            </div>
          </div>
        </div>
        {isPast ? (
          <Button variant="outline" className="w-full">
            View Details
          </Button>
        ) : isOrganizer ? (
          <Button variant="outline" className="w-full">
            Manage Event
          </Button>
        ) : isAttending ? (
          <Button variant="outline" className="w-full">
            Cancel RSVP
          </Button>
        ) : (
          <Button className="w-full">RSVP</Button>
        )}
      </CardContent>
    </Card>
  )
}

function Clock(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  )
}
