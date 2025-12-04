import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Check, Eye, MoreHorizontal, Search, Trash2, Users, X } from "lucide-react"
import AdminLayout from "@/components/admin-layout"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const clusters = [
  {
    id: 1,
    name: "Web Development Club",
    creator: "Sarah Johnson",
    university: "University of Nairobi",
    category: "Technology",
    members: 128,
    posts: 45,
    status: "Active",
    privacy: "Public",
    createdAt: "2024-01-15",
    description: "A community for web developers to share knowledge and collaborate on projects.",
  },
  {
    id: 2,
    name: "AI Research Group",
    creator: "Michael Omondi",
    university: "JKUAT",
    category: "Academic",
    members: 86,
    posts: 32,
    status: "Pending",
    privacy: "Private",
    createdAt: "2024-02-01",
    description: "Exploring artificial intelligence, machine learning, and data science.",
  },
  {
    id: 3,
    name: "Photography Society",
    creator: "Amina Hassan",
    university: "Kenyatta University",
    category: "Arts",
    members: 95,
    posts: 67,
    status: "Active",
    privacy: "Public",
    createdAt: "2024-01-20",
    description: "For photography enthusiasts to share their work and learn new techniques.",
  },
  {
    id: 4,
    name: "Inappropriate Group Name",
    creator: "David Mwangi",
    university: "JKUAT",
    category: "Other",
    members: 5,
    posts: 2,
    status: "Suspended",
    privacy: "Public",
    createdAt: "2024-03-01",
    description: "This group violates community guidelines.",
  },
  {
    id: 5,
    name: "Entrepreneurship Hub",
    creator: "Lucy Wambui",
    university: "University of Nairobi",
    category: "Business",
    members: 145,
    posts: 78,
    status: "Active",
    privacy: "Public",
    createdAt: "2024-01-10",
    description: "Connect with student entrepreneurs and learn about business opportunities.",
  },
]

export default function ClustersPage() {
  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Cluster Management</h1>
          <p className="text-muted-foreground">Manage and moderate clusters (groups) across all universities.</p>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Clusters</CardTitle>
              <Users className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">342</div>
              <p className="text-xs text-muted-foreground">+12 from last month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Approval</CardTitle>
              <Eye className="h-4 w-4 text-amber-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-amber-600">5</div>
              <p className="text-xs text-muted-foreground">Awaiting review</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Clusters</CardTitle>
              <Check className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">325</div>
              <p className="text-xs text-muted-foreground">95% of total clusters</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Suspended</CardTitle>
              <X className="h-4 w-4 text-red-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">12</div>
              <p className="text-xs text-muted-foreground">Policy violations</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>All Clusters</CardTitle>
            <CardDescription>Monitor and manage all clusters created by users across universities.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-2 mb-4">
              <div className="relative flex-1">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search clusters..." className="pl-8" />
              </div>
              <Select>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="suspended">Suspended</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="technology">Technology</SelectItem>
                  <SelectItem value="academic">Academic</SelectItem>
                  <SelectItem value="arts">Arts</SelectItem>
                  <SelectItem value="business">Business</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Cluster</TableHead>
                  <TableHead>Creator</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Members</TableHead>
                  <TableHead>Activity</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {clusters.map((cluster) => (
                  <TableRow key={cluster.id}>
                    <TableCell>
                      <div className="flex items-center space-x-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100">
                          <Users className="h-4 w-4 text-blue-700" />
                        </div>
                        <div>
                          <div className="font-medium">{cluster.name}</div>
                          <div className="text-sm text-muted-foreground">
                            <Badge variant="outline" className="text-xs">
                              {cluster.privacy}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{cluster.creator}</div>
                        <div className="text-sm text-muted-foreground">{cluster.university}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{cluster.category}</Badge>
                    </TableCell>
                    <TableCell>{cluster.members}</TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <div>{cluster.posts} posts</div>
                        <div className="text-muted-foreground">Active</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          cluster.status === "Active"
                            ? "default"
                            : cluster.status === "Pending"
                              ? "secondary"
                              : cluster.status === "Suspended"
                                ? "destructive"
                                : "outline"
                        }
                      >
                        {cluster.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{cluster.createdAt}</TableCell>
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
                          <DropdownMenuItem>View members</DropdownMenuItem>
                          <DropdownMenuItem>View posts</DropdownMenuItem>
                          <DropdownMenuSeparator />
                          {cluster.status === "Pending" && (
                            <>
                              <DropdownMenuItem className="text-green-600">
                                <Check className="mr-2 h-4 w-4" />
                                Approve cluster
                              </DropdownMenuItem>
                              <DropdownMenuItem className="text-red-600">
                                <X className="mr-2 h-4 w-4" />
                                Reject cluster
                              </DropdownMenuItem>
                            </>
                          )}
                          <DropdownMenuItem className="text-red-600">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete cluster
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
