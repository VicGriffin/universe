import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Building, Search } from "lucide-react"
import DashboardHeader from "@/components/dashboard-header"
import ClusterCard from "@/components/cluster-card"

export default function ExplorePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <DashboardHeader />
      <div className="container py-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Explore Universe</h1>
          <p className="text-gray-500">Discover universities, people, clusters, and more</p>
        </div>

        <div className="relative mb-8">
          <Search className="absolute left-3 top-3 h-5 w-5 text-gray-500" />
          <Input
            type="search"
            placeholder="Search for universities, people, clusters..."
            className="w-full pl-10 py-6 text-lg"
          />
        </div>

        <Tabs defaultValue="universities" className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="universities">Universities</TabsTrigger>
            <TabsTrigger value="people">People</TabsTrigger>
            <TabsTrigger value="clusters">Clusters</TabsTrigger>
            <TabsTrigger value="trending">Trending</TabsTrigger>
          </TabsList>

          <TabsContent value="universities" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <UniversityCard name="University of Nairobi" location="Nairobi, Kenya" students={15000} />
              <UniversityCard name="Kenyatta University" location="Nairobi, Kenya" students={12500} />
              <UniversityCard name="JKUAT" location="Juja, Kenya" students={11000} />
              <UniversityCard name="Meru University of Technology" location="Meru, Kenya" students={8000} />
              <UniversityCard name="Mount Kenya University" location="Thika, Kenya" students={9500} />
              <UniversityCard name="Embu University" location="Embu, Kenya" students={6000} />
            </div>
          </TabsContent>

          <TabsContent value="people" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <PersonCard name="Sarah Johnson" role="Computer Science, UoN" mutualConnections={5} />
              <PersonCard name="Michael Omondi" role="Business Administration, JKUAT" mutualConnections={3} />
              <PersonCard name="Amina Hassan" role="Engineering, KU" mutualConnections={7} />
              <PersonCard name="David Mwangi" role="Computer Engineering, JKUAT" mutualConnections={2} />
              <PersonCard name="Lucy Wambui" role="Medicine, UoN" mutualConnections={4} />
              <PersonCard name="James Kariuki" role="Economics, MKU" mutualConnections={1} />
            </div>
          </TabsContent>

          <TabsContent value="clusters" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <Card>
                <CardHeader>
                  <CardTitle>Tech Clusters</CardTitle>
                  <CardDescription>Technology and computing groups</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ClusterCard name="Web Development Club" members={128} />
                  <ClusterCard name="AI Research Group" members={86} />
                  <ClusterCard name="Cybersecurity Team" members={64} />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Academic Clusters</CardTitle>
                  <CardDescription>Study and research groups</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ClusterCard name="Physics Study Group" members={42} />
                  <ClusterCard name="Literature Circle" members={56} />
                  <ClusterCard name="Research Methodology" members={78} />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Arts & Culture</CardTitle>
                  <CardDescription>Creative and cultural groups</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ClusterCard name="Photography Society" members={95} />
                  <ClusterCard name="Drama Club" members={72} />
                  <ClusterCard name="Music Ensemble" members={48} />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Sports & Fitness</CardTitle>
                  <CardDescription>Athletic and wellness groups</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ClusterCard name="Football Team" members={110} />
                  <ClusterCard name="Yoga & Meditation" members={65} />
                  <ClusterCard name="Athletics Club" members={82} />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Career & Professional</CardTitle>
                  <CardDescription>Career development groups</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ClusterCard name="Entrepreneurship Hub" members={145} />
                  <ClusterCard name="Future Leaders" members={92} />
                  <ClusterCard name="Professional Networking" members={118} />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Social Impact</CardTitle>
                  <CardDescription>Community service groups</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ClusterCard name="Environmental Club" members={87} />
                  <ClusterCard name="Community Outreach" members={104} />
                  <ClusterCard name="Mental Health Awareness" members={76} />
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="trending" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Trending Topics</CardTitle>
                <CardDescription>Popular discussions across universities</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="rounded-lg bg-gray-100 p-4">
                    <div className="font-medium text-lg mb-1">#TechInnovation</div>
                    <p className="text-gray-600 mb-2">
                      Students discussing the latest technology trends and innovations
                    </p>
                    <div className="text-sm text-gray-500">1,245 posts • 328 participants</div>
                  </div>

                  <div className="rounded-lg bg-gray-100 p-4">
                    <div className="font-medium text-lg mb-1">#CareerAdvice</div>
                    <p className="text-gray-600 mb-2">
                      Tips and advice for landing internships and jobs after graduation
                    </p>
                    <div className="text-sm text-gray-500">982 posts • 256 participants</div>
                  </div>

                  <div className="rounded-lg bg-gray-100 p-4">
                    <div className="font-medium text-lg mb-1">#StudyAbroad</div>
                    <p className="text-gray-600 mb-2">Experiences and opportunities for international education</p>
                    <div className="text-sm text-gray-500">756 posts • 189 participants</div>
                  </div>

                  <div className="rounded-lg bg-gray-100 p-4">
                    <div className="font-medium text-lg mb-1">#Internships</div>
                    <p className="text-gray-600 mb-2">Current internship opportunities and application tips</p>
                    <div className="text-sm text-gray-500">621 posts • 174 participants</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

interface UniversityCardProps {
  name: string
  location: string
  students: number
}

function UniversityCard({ name, location, students }: UniversityCardProps) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-700">
            <Building className="h-6 w-6" />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-lg mb-1">{name}</h3>
            <div className="text-sm text-gray-500 mb-3">
              {location} • {students.toLocaleString()} students
            </div>
            <Button className="w-full">View University</Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

interface PersonCardProps {
  name: string
  role: string
  mutualConnections: number
}

function PersonCard({ name, role, mutualConnections }: PersonCardProps) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-700">
            <span className="text-lg font-medium">{name.charAt(0)}</span>
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-lg mb-1">{name}</h3>
            <div className="text-sm text-gray-500 mb-3">{role}</div>
            <div className="text-xs text-gray-500 mb-3">{mutualConnections} mutual connections</div>
            <Button className="w-full">Connect</Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
