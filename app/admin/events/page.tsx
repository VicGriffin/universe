import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Calendar, Check, Eye, MoreHorizontal, Search, Star, X } from "lucide-react"
import AdminLayout from "@/components/admin-layout"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const events = [
  {
    id: 1,
    title: "Tech Hackathon 2025",
    organizer: "Sarah Johnson",
    university: "University of Nairobi",
    date: "2025-03-15",
    time: "09:00 AM",
    location: "Computer Science Building",
    attendees: 86,
    status: "Approved",
    category: "Technology",
    featured: true,
  },
  {
    id: 2,
    title: "Career Fair",
    organizer: "Michael Omondi",
    university: "JKUAT",
    date: "2025-03-22",
    time: "10:00 AM",
    location: "Business School",
    attendees: 215,
    status: "Pending",
    category: "Career",
    featured: false,
  },
  {
    id: 3,
    title: "Cultural Festival",
    organizer: "Amina Hassan",
    university: "Kenyatta University",
    date: "2025-04-12",
    time: "11:00 AM",
    location: "University Grounds",
    attendees: 350,
    status: "Approved",
    category: "Social",
    featured: true,
  },
  {
    id: 4,
    title: "Inappropriate Event Title",
    organizer: "David Mwangi",
    university: "JKUAT",
    date: "2025-04-01",
    time: "02:00 PM",
    location: "Unknown Location",
    attendees: 5,
    status: "Rejected",
    category: "Other",
    featured: false,
  },
]

export default function EventsPage() {
  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Event Management</h1>
          <p className="text-muted-foreground">
            Review, approve, and manage events created by users across all universities.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>All Events</CardTitle>
            <CardDescription>Monitor and approve events submitted by students and organizations.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-2 mb-4">
              <div className="relative flex-1">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search events..." className="pl-8" />
              </div>
              <Select>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="technology">Technology</SelectItem>
                  <SelectItem value="career">Career</SelectItem>
                  <SelectItem value="social">Social</SelectItem>
                  <SelectItem value="academic">Academic</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Event</TableHead>
                  <TableHead>Organizer</TableHead>
                  <TableHead>Date & Time</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Attendees</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {events.map((event) => (
                  <TableRow key={event.id}>
                    <TableCell>
                      <div className="flex items-center space-x-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100">
                          <Calendar className="h-4 w-4 text-blue-700" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <div className="font-medium">{event.title}</div>
                            {event.featured && <Star className="h-4 w-4 text-amber-500 fill-current" />}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            <Badge variant="outline" className="text-xs">
                              {event.category}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{event.organizer}</div>
                        <div className="text-sm text-muted-foreground">{event.university}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{event.date}</div>
                        <div className="text-sm text-muted-foreground">{event.time}</div>
                      </div>
                    </TableCell>
                    <TableCell>{event.location}</TableCell>
                    <TableCell>{event.attendees}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          event.status === "Approved"
                            ? "default"
                            : event.status === "Pending"
                              ? "secondary"
                              : event.status === "Rejected"
                                ? "destructive"
                                : "outline"
                        }
                      >
                        {event.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem>
                            <Eye className="mr-2 h-4 w-4" />
                            View details
                          </DropdownMenuItem>
                          <DropdownMenuItem>View organizer</DropdownMenuItem>
                          <DropdownMenuSeparator />
                          {event.status === "Pending" && (
                            <>
                              <DropdownMenuItem className="text-green-600">
                                <Check className="mr-2 h-4 w-4" />
                                Approve event
                              </DropdownMenuItem>
                              <DropdownMenuItem className="text-red-600">
                                <X className="mr-2 h-4 w-4" />
                                Reject event
                              </DropdownMenuItem>
                            </>
                          )}
                          <DropdownMenuItem>
                            <Star className="mr-2 h-4 w-4" />
                            {event.featured ? "Remove from featured" : "Feature event"}
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}
