import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Bell, Lock, Moon, Shield, Users } from "lucide-react"
import AdminLayout from "@/components/admin-layout"

export default function AdminSettingsPage() {
  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Admin Settings</h1>
          <p className="text-muted-foreground">
            Configure platform settings, manage roles, and customize the admin experience.
          </p>
        </div>

        <Tabs defaultValue="general" className="w-full">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="md:w-64">
              <TabsList className="flex flex-col items-start h-auto p-0 bg-transparent">
                <TabsTrigger value="general" className="w-full justify-start px-3 py-2 data-[state=active]:bg-blue-50">
                  <Shield className="mr-2 h-4 w-4" />
                  General
                </TabsTrigger>
                <TabsTrigger value="roles" className="w-full justify-start px-3 py-2 data-[state=active]:bg-blue-50">
                  <Users className="mr-2 h-4 w-4" />
                  Roles & Permissions
                </TabsTrigger>
                <TabsTrigger
                  value="moderation"
                  className="w-full justify-start px-3 py-2 data-[state=active]:bg-blue-50"
                >
                  <Lock className="mr-2 h-4 w-4" />
                  Moderation
                </TabsTrigger>
                <TabsTrigger
                  value="notifications"
                  className="w-full justify-start px-3 py-2 data-[state=active]:bg-blue-50"
                >
                  <Bell className="mr-2 h-4 w-4" />
                  Notifications
                </TabsTrigger>
                <TabsTrigger
                  value="appearance"
                  className="w-full justify-start px-3 py-2 data-[state=active]:bg-blue-50"
                >
                  <Moon className="mr-2 h-4 w-4" />
                  Appearance
                </TabsTrigger>
              </TabsList>
            </div>
            <div className="flex-1">
              <TabsContent value="general" className="mt-0">
                <Card>
                  <CardHeader>
                    <CardTitle>General Settings</CardTitle>
                    <CardDescription>Configure basic platform settings and policies</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="platform-name">Platform Name</Label>
                        <Input id="platform-name" defaultValue="Universe" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="platform-description">Platform Description</Label>
                        <Textarea
                          id="platform-description"
                          placeholder="Describe your platform"
                          defaultValue="The ultimate social platform designed exclusively for university students."
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="support-email">Support Email</Label>
                        <Input id="support-email" type="email" defaultValue="support@universe.edu" />
                      </div>
                    </div>
                    <div className="space-y-4">
                      <h3 className="text-lg font-medium">Content Policies</h3>
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium">Auto-moderate posts</div>
                          <div className="text-sm text-muted-foreground">
                            Automatically flag posts that may violate guidelines
                          </div>
                        </div>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium">Require event approval</div>
                          <div className="text-sm text-muted-foreground">
                            All events must be approved before being published
                          </div>
                        </div>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium">Enable cluster creation</div>
                          <div className="text-sm text-muted-foreground">Allow users to create new clusters</div>
                        </div>
                        <Switch defaultChecked />
                      </div>
                    </div>
                    <Button>Save General Settings</Button>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="roles" className="mt-0">
                <Card>
                  <CardHeader>
                    <CardTitle>Roles & Permissions</CardTitle>
                    <CardDescription>Manage admin roles and their permissions</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <h3 className="text-lg font-medium">Current Admins</h3>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100">
                              <span className="text-sm font-medium text-blue-700">SA</span>
                            </div>
                            <div>
                              <div className="font-medium">Super Admin</div>
                              <div className="text-sm text-muted-foreground">admin@universe.edu</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm bg-blue-100 text-blue-700 px-2 py-1 rounded">Super Admin</span>
                            <Button variant="outline" size="sm">
                              Edit
                            </Button>
                          </div>
                        </div>
                        <div className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100">
                              <span className="text-sm font-medium text-blue-700">MO</span>
                            </div>
                            <div>
                              <div className="font-medium">Michael Omondi</div>
                              <div className="text-sm text-muted-foreground">michael@jkuat.ac.ke</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm bg-green-100 text-green-700 px-2 py-1 rounded">Moderator</span>
                            <Button variant="outline" size="sm">
                              Edit
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <h3 className="text-lg font-medium">Add New Admin</h3>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="admin-email">Email Address</Label>
                          <Input id="admin-email" type="email" placeholder="admin@university.edu" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="admin-role">Role</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select role" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="moderator">Moderator</SelectItem>
                              <SelectItem value="admin">Admin</SelectItem>
                              <SelectItem value="super-admin">Super Admin</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <Button>Add Admin</Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="moderation" className="mt-0">
                <Card>
                  <CardHeader>
                    <CardTitle>Moderation Settings</CardTitle>
                    <CardDescription>Configure automated moderation and content filtering</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <h3 className="text-lg font-medium">Automated Moderation</h3>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium">Spam Detection</div>
                            <div className="text-sm text-muted-foreground">
                              Automatically detect and flag spam content
                            </div>
                          </div>
                          <Switch defaultChecked />
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium">Profanity Filter</div>
                            <div className="text-sm text-muted-foreground">
                              Filter out inappropriate language in posts and comments
                            </div>
                          </div>
                          <Switch defaultChecked />
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium">Image Content Scanning</div>
                            <div className="text-sm text-muted-foreground">
                              Scan uploaded images for inappropriate content
                            </div>
                          </div>
                          <Switch />
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <h3 className="text-lg font-medium">Report Thresholds</h3>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="auto-hide-threshold">Auto-hide threshold</Label>
                          <Input id="auto-hide-threshold" type="number" defaultValue="3" />
                          <div className="text-xs text-muted-foreground">
                            Number of reports before content is automatically hidden
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="escalation-threshold">Escalation threshold</Label>
                          <Input id="escalation-threshold" type="number" defaultValue="5" />
                          <div className="text-xs text-muted-foreground">
                            Number of reports before escalating to admin review
                          </div>
                        </div>
                      </div>
                    </div>
                    <Button>Save Moderation Settings</Button>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="notifications" className="mt-0">
                <Card>
                  <CardHeader>
                    <CardTitle>Admin Notifications</CardTitle>
                    <CardDescription>Configure when and how you receive admin notifications</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <h3 className="text-lg font-medium">Email Notifications</h3>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium">New reports</div>
                            <div className="text-sm text-muted-foreground">
                              Get notified when users submit new reports
                            </div>
                          </div>
                          <Switch defaultChecked />
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium">High priority alerts</div>
                            <div className="text-sm text-muted-foreground">
                              Immediate notifications for urgent issues
                            </div>
                          </div>
                          <Switch defaultChecked />
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium">Daily summary</div>
                            <div className="text-sm text-muted-foreground">
                              Daily digest of platform activity and pending tasks
                            </div>
                          </div>
                          <Switch />
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <h3 className="text-lg font-medium">In-App Notifications</h3>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium">Real-time alerts</div>
                            <div className="text-sm text-muted-foreground">
                              Show notifications in the admin dashboard
                            </div>
                          </div>
                          <Switch defaultChecked />
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium">Sound notifications</div>
                            <div className="text-sm text-muted-foreground">Play sound for important notifications</div>
                          </div>
                          <Switch />
                        </div>
                      </div>
                    </div>
                    <Button>Save Notification Settings</Button>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="appearance" className="mt-0">
                <Card>
                  <CardHeader>
                    <CardTitle>Admin Dashboard Appearance</CardTitle>
                    <CardDescription>Customize the look and feel of the admin interface</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <h3 className="text-lg font-medium">Theme</h3>
                      <div className="grid grid-cols-3 gap-4">
                        <div className="rounded-lg border p-4 cursor-pointer bg-white">
                          <div className="flex flex-col items-center gap-2">
                            <div className="h-20 w-full rounded bg-white border"></div>
                            <div className="font-medium">Light</div>
                          </div>
                        </div>
                        <div className="rounded-lg border p-4 cursor-pointer">
                          <div className="flex flex-col items-center gap-2">
                            <div className="h-20 w-full rounded bg-gray-900"></div>
                            <div className="font-medium">Dark</div>
                          </div>
                        </div>
                        <div className="rounded-lg border p-4 cursor-pointer">
                          <div className="flex flex-col items-center gap-2">
                            <div className="h-20 w-full rounded bg-gradient-to-b from-white to-gray-900"></div>
                            <div className="font-medium">System</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <h3 className="text-lg font-medium">Dashboard Layout</h3>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium">Compact sidebar</div>
                            <div className="text-sm text-muted-foreground">Use a more compact sidebar layout</div>
                          </div>
                          <Switch />
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium">Show activity feed</div>
                            <div className="text-sm text-muted-foreground">
                              Display recent activity on the dashboard
                            </div>
                          </div>
                          <Switch defaultChecked />
                        </div>
                      </div>
                    </div>
                    <Button>Save Appearance Settings</Button>
                  </CardContent>
                </Card>
              </TabsContent>
            </div>
          </div>
        </Tabs>
      </div>
    </AdminLayout>
  )
}
