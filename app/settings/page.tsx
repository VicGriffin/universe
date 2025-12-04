import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Bell, Lock, Moon, Shield, User } from "lucide-react"
import DashboardHeader from "@/components/dashboard-header"

export default function SettingsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <DashboardHeader />
      <div className="container py-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Settings</h1>
          <p className="text-gray-500">Manage your account preferences and profile</p>
        </div>

        <Tabs defaultValue="profile" className="w-full">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="md:w-64">
              <TabsList className="flex flex-col items-start h-auto p-0 bg-transparent">
                <TabsTrigger value="profile" className="w-full justify-start px-3 py-2 data-[state=active]:bg-blue-50">
                  <User className="mr-2 h-4 w-4" />
                  Profile
                </TabsTrigger>
                <TabsTrigger value="account" className="w-full justify-start px-3 py-2 data-[state=active]:bg-blue-50">
                  <Shield className="mr-2 h-4 w-4" />
                  Account
                </TabsTrigger>
                <TabsTrigger value="privacy" className="w-full justify-start px-3 py-2 data-[state=active]:bg-blue-50">
                  <Lock className="mr-2 h-4 w-4" />
                  Privacy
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
              <TabsContent value="profile" className="mt-0">
                <Card>
                  <CardHeader>
                    <CardTitle>Profile Information</CardTitle>
                    <CardDescription>Update your personal information and university details</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex flex-col md:flex-row gap-6">
                      <div className="md:w-1/3 flex flex-col items-center">
                        <div className="flex h-32 w-32 items-center justify-center rounded-full bg-blue-100 mb-4">
                          <span className="text-4xl font-medium text-blue-700">JD</span>
                        </div>
                        <Button variant="outline" size="sm">
                          Change Photo
                        </Button>
                      </div>
                      <div className="md:w-2/3 space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="first-name">First name</Label>
                            <Input id="first-name" defaultValue="John" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="last-name">Last name</Label>
                            <Input id="last-name" defaultValue="Doe" />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">Email</Label>
                          <Input id="email" type="email" defaultValue="john.doe@example.com" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="university">University</Label>
                          <Select defaultValue="uon">
                            <SelectTrigger>
                              <SelectValue placeholder="Select your university" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="mut">Meru University of Technology</SelectItem>
                              <SelectItem value="uon">University of Nairobi</SelectItem>
                              <SelectItem value="ku">Kenyatta University</SelectItem>
                              <SelectItem value="mku">Mount Kenya University</SelectItem>
                              <SelectItem value="jkuat">JKUAT</SelectItem>
                              <SelectItem value="embu">Embu University</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="major">Major/Course</Label>
                          <Input id="major" defaultValue="Computer Science" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="year">Year of Study</Label>
                          <Select defaultValue="3">
                            <SelectTrigger>
                              <SelectValue placeholder="Select your year" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="1">First Year</SelectItem>
                              <SelectItem value="2">Second Year</SelectItem>
                              <SelectItem value="3">Third Year</SelectItem>
                              <SelectItem value="4">Fourth Year</SelectItem>
                              <SelectItem value="5">Fifth Year</SelectItem>
                              <SelectItem value="pg">Postgraduate</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="bio">Bio</Label>
                          <Textarea
                            id="bio"
                            placeholder="Tell us about yourself"
                            defaultValue="Computer Science student at UoN. Passionate about web development and AI."
                          />
                        </div>
                        <Button>Save Changes</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="account" className="mt-0">
                <Card>
                  <CardHeader>
                    <CardTitle>Account Settings</CardTitle>
                    <CardDescription>Manage your account security and preferences</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <h3 className="text-lg font-medium">Password</h3>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="current-password">Current Password</Label>
                          <Input id="current-password" type="password" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="new-password">New Password</Label>
                          <Input id="new-password" type="password" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="confirm-password">Confirm New Password</Label>
                          <Input id="confirm-password" type="password" />
                        </div>
                        <Button>Update Password</Button>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <h3 className="text-lg font-medium">Connected Accounts</h3>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <svg className="h-5 w-5" viewBox="0 0 24 24">
                              <path
                                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                                fill="#4285F4"
                              />
                              <path
                                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                                fill="#34A853"
                              />
                              <path
                                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                                fill="#FBBC05"
                              />
                              <path
                                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                                fill="#EA4335"
                              />
                              <path d="M1 1h22v22H1z" fill="none" />
                            </svg>
                            <div>Google</div>
                          </div>
                          <Button variant="outline" size="sm">
                            Connected
                          </Button>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <h3 className="text-lg font-medium">Danger Zone</h3>
                      <div className="rounded-lg border border-red-200 p-4">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                          <div>
                            <h4 className="font-medium text-red-600">Delete Account</h4>
                            <p className="text-sm text-gray-500">
                              Permanently delete your account and all of your content.
                            </p>
                          </div>
                          <Button variant="destructive" className="mt-2 sm:mt-0">
                            Delete Account
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="privacy" className="mt-0">
                <Card>
                  <CardHeader>
                    <CardTitle>Privacy Settings</CardTitle>
                    <CardDescription>Control who can see your profile and content</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <h3 className="text-lg font-medium">Profile Visibility</h3>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium">Who can see my profile</div>
                            <div className="text-sm text-gray-500">Control who can view your profile information</div>
                          </div>
                          <Select defaultValue="university">
                            <SelectTrigger className="w-40">
                              <SelectValue placeholder="Select option" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="everyone">Everyone</SelectItem>
                              <SelectItem value="university">University Only</SelectItem>
                              <SelectItem value="connections">Connections Only</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium">Who can see my posts</div>
                            <div className="text-sm text-gray-500">Control who can view your posts and activities</div>
                          </div>
                          <Select defaultValue="everyone">
                            <SelectTrigger className="w-40">
                              <SelectValue placeholder="Select option" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="everyone">Everyone</SelectItem>
                              <SelectItem value="university">University Only</SelectItem>
                              <SelectItem value="connections">Connections Only</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <h3 className="text-lg font-medium">Communication</h3>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium">Who can message me</div>
                            <div className="text-sm text-gray-500">Control who can send you direct messages</div>
                          </div>
                          <Select defaultValue="connections">
                            <SelectTrigger className="w-40">
                              <SelectValue placeholder="Select option" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="everyone">Everyone</SelectItem>
                              <SelectItem value="university">University Only</SelectItem>
                              <SelectItem value="connections">Connections Only</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium">Who can invite me to clusters</div>
                            <div className="text-sm text-gray-500">Control who can invite you to join clusters</div>
                          </div>
                          <Select defaultValue="everyone">
                            <SelectTrigger className="w-40">
                              <SelectValue placeholder="Select option" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="everyone">Everyone</SelectItem>
                              <SelectItem value="university">University Only</SelectItem>
                              <SelectItem value="connections">Connections Only</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>
                    <Button>Save Privacy Settings</Button>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="notifications" className="mt-0">
                <Card>
                  <CardHeader>
                    <CardTitle>Notification Preferences</CardTitle>
                    <CardDescription>Control how and when you receive notifications</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <h3 className="text-lg font-medium">Email Notifications</h3>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium">New messages</div>
                            <div className="text-sm text-gray-500">Receive email notifications for new messages</div>
                          </div>
                          <Switch defaultChecked />
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium">Event reminders</div>
                            <div className="text-sm text-gray-500">Receive email reminders for upcoming events</div>
                          </div>
                          <Switch defaultChecked />
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium">Cluster updates</div>
                            <div className="text-sm text-gray-500">
                              Receive email notifications for cluster activities
                            </div>
                          </div>
                          <Switch />
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <h3 className="text-lg font-medium">Push Notifications</h3>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium">New messages</div>
                            <div className="text-sm text-gray-500">Receive push notifications for new messages</div>
                          </div>
                          <Switch defaultChecked />
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium">Connection requests</div>
                            <div className="text-sm text-gray-500">
                              Receive push notifications for connection requests
                            </div>
                          </div>
                          <Switch defaultChecked />
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium">Event reminders</div>
                            <div className="text-sm text-gray-500">Receive push notifications for upcoming events</div>
                          </div>
                          <Switch defaultChecked />
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium">Cluster updates</div>
                            <div className="text-sm text-gray-500">
                              Receive push notifications for cluster activities
                            </div>
                          </div>
                          <Switch defaultChecked />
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
                    <CardTitle>Appearance Settings</CardTitle>
                    <CardDescription>Customize how Universe looks for you</CardDescription>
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
                      <h3 className="text-lg font-medium">Font Size</h3>
                      <div className="space-y-4">
                        <div className="flex items-center gap-4">
                          <div className="text-sm">A</div>
                          <input type="range" min="1" max="3" defaultValue="2" className="w-full" />
                          <div className="text-lg">A</div>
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
    </div>
  )
}
