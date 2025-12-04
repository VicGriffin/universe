import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Eye, MoreHorizontal, Search, Trash2 } from "lucide-react"
import AdminLayout from "@/components/admin-layout"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const posts = [
  {
    id: 1,
    author: "Sarah Johnson",
    university: "University of Nairobi",
    content:
      "Just finished my final project for the semester! So excited to share what I've learned about machine learning algorithms...",
    cluster: "AI Research Group",
    reports: 0,
    likes: 24,
    comments: 8,
    createdAt: "2024-03-15 10:30",
    status: "Active",
  },
  {
    id: 2,
    author: "Michael Omondi",
    university: "JKUAT",
    content:
      "Our business club is hosting a networking event next week. Great opportunity to meet industry professionals...",
    cluster: "Business Club",
    reports: 2,
    likes: 42,
    comments: 15,
    createdAt: "2024-03-15 08:15",
    status: "Reported",
  },
  {
    id: 3,
    author: "Amina Hassan",
    university: "Kenyatta University",
    content: "Looking for study partners for the upcoming calculus exam. We're meeting at the library on Thursday...",
    cluster: "Mathematics Study Group",
    reports: 0,
    likes: 18,
    comments: 12,
    createdAt: "2024-03-14 16:45",
    status: "Active",
  },
  {
    id: 4,
    author: "David Mwangi",
    university: "JKUAT",
    content: "This post contains inappropriate content that violates community guidelines...",
    cluster: "General Discussion",
    reports: 5,
    likes: 3,
    comments: 1,
    createdAt: "2024-03-14 14:20",
    status: "Under Review",
  },
]

export default function PostsPage() {
  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Post Moderation</h1>
          <p className="text-muted-foreground">Review and moderate posts across all universities and clusters.</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>All Posts</CardTitle>
            <CardDescription>Monitor and moderate user-generated content on the platform.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-2 mb-4">
              <div className="relative flex-1">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search posts..." className="pl-8" />
              </div>
              <Select>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filter" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Posts</SelectItem>
                  <SelectItem value="reported">Reported Only</SelectItem>
                  <SelectItem value="under-review">Under Review</SelectItem>
                  <SelectItem value="flagged">Flagged</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="University" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Universities</SelectItem>
                  <SelectItem value="uon">University of Nairobi</SelectItem>
                  <SelectItem value="jkuat">JKUAT</SelectItem>
                  <SelectItem value="ku">Kenyatta University</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Author</TableHead>
                  <TableHead>Content</TableHead>
                  <TableHead>Cluster</TableHead>
                  <TableHead>Engagement</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {posts.map((post) => (
                  <TableRow key={post.id}>
                    <TableCell>
                      <div className="flex items-center space-x-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100">
                          <span className="text-xs font-medium text-blue-700">
                            {post.author
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </span>
                        </div>
                        <div>
                          <div className="font-medium">{post.author}</div>
                          <div className="text-sm text-muted-foreground">{post.university}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="max-w-md">
                      <div className="truncate">{post.content}</div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{post.cluster}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <div>{post.likes} likes</div>
                        <div className="text-muted-foreground">{post.comments} comments</div>
                        {post.reports > 0 && <div className="text-red-600">{post.reports} reports</div>}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          post.status === "Active"
                            ? "default"
                            : post.status === "Reported"
                              ? "destructive"
                              : post.status === "Under Review"
                                ? "secondary"
                                : "outline"
                        }
                      >
                        {post.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{post.createdAt}</TableCell>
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
                            View full post
                          </DropdownMenuItem>
                          <DropdownMenuItem>View reports</DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem>Mark as reviewed</DropdownMenuItem>
                          <DropdownMenuItem className="text-red-600">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete post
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
