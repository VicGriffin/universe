import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, Search, Users } from "lucide-react"
import DashboardHeader from "@/components/dashboard-header"

export default function ClustersPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <DashboardHeader />
      <div className="container py-6">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Clusters</h1>
            <p className="text-gray-500">Join and create communities based on your interests</p>
          </div>
          <Button>
            <Plus className="mr-2 h-4 w-4" /> Create Cluster
          </Button>
        </div>

        <div className="relative mb-8">
          <Search className="absolute left-3 top-3 h-5 w-5 text-gray-500" />
          <Input type="search" placeholder="Search clusters..." className="w-full pl-10 py-6 text-lg" />
        </div>

        <Tabs defaultValue="my-clusters" className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="my-clusters">My Clusters</TabsTrigger>
            <TabsTrigger value="discover">Discover</TabsTrigger>
            <TabsTrigger value="university">University</TabsTrigger>
          </TabsList>

          <TabsContent value="my-clusters" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <ClusterDetailCard
                name="Web Development Club"
                description="A community for web developers to share knowledge and collaborate on projects."
                members={128}
                posts={45}
                isAdmin={true}
              />
              <ClusterDetailCard
                name="AI Research Group"
                description="Exploring artificial intelligence, machine learning, and data science."
                members={86}
                posts={32}
                isAdmin={false}
              />
              <ClusterDetailCard
                name="Photography Society"
                description="For photography enthusiasts to share their work and learn new techniques."
                members={95}
                posts={67}
                isAdmin={false}
              />
            </div>
          </TabsContent>

          <TabsContent value="discover" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <ClusterDetailCard
                name="Entrepreneurship Hub"
                description="Connect with student entrepreneurs and learn about business opportunities."
                members={145}
                posts={78}
                isJoined={false}
              />
              <ClusterDetailCard
                name="Debate Team"
                description="Improve your public speaking and critical thinking skills."
                members={42}
                posts={23}
                isJoined={false}
              />
              <ClusterDetailCard
                name="Environmental Club"
                description="Working together to promote sustainability and environmental awareness."
                members={87}
                posts={56}
                isJoined={false}
              />
              <ClusterDetailCard
                name="Literature Circle"
                description="Discuss books, poetry, and all forms of literature."
                members={56}
                posts={41}
                isJoined={false}
              />
              <ClusterDetailCard
                name="Future Leaders"
                description="Developing leadership skills and networking with professionals."
                members={92}
                posts={38}
                isJoined={false}
              />
              <ClusterDetailCard
                name="Music Ensemble"
                description="For musicians and music lovers to collaborate and share their passion."
                members={48}
                posts={29}
                isJoined={false}
              />
            </div>
          </TabsContent>

          <TabsContent value="university" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <ClusterDetailCard
                name="UoN Student Council"
                description="Official student representative body for University of Nairobi."
                members={215}
                posts={124}
                isJoined={false}
                isOfficial={true}
              />
              <ClusterDetailCard
                name="Computer Science Department"
                description="Official group for CS students and faculty at UoN."
                members={178}
                posts={86}
                isJoined={true}
                isOfficial={true}
              />
              <ClusterDetailCard
                name="UoN Alumni Network"
                description="Stay connected with fellow graduates and university updates."
                members={342}
                posts={156}
                isJoined={false}
                isOfficial={true}
              />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

interface ClusterDetailCardProps {
  name: string
  description: string
  members: number
  posts: number
  isAdmin?: boolean
  isJoined?: boolean
  isOfficial?: boolean
}

function ClusterDetailCard({
  name,
  description,
  members,
  posts,
  isAdmin,
  isJoined,
  isOfficial,
}: ClusterDetailCardProps) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-700">
              <Users className="h-6 w-6" />
            </div>
            <CardTitle>{name}</CardTitle>
          </div>
          {isOfficial && (
            <div className="rounded-full bg-blue-100 px-2 py-1 text-xs font-medium text-blue-700">Official</div>
          )}
        </div>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
          <div>{members} members</div>
          <div>{posts} posts</div>
        </div>
        {isAdmin ? (
          <Button variant="outline" className="w-full">
            Manage
          </Button>
        ) : isJoined ? (
          <Button variant="outline" className="w-full">
            View
          </Button>
        ) : (
          <Button className="w-full">Join</Button>
        )}
      </CardContent>
    </Card>
  )
}
