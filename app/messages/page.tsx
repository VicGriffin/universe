import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Send } from "lucide-react"
import DashboardHeader from "@/components/dashboard-header"

export default function MessagesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <DashboardHeader />
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div className="w-80 border-r bg-white">
          <div className="p-4">
            <div className="relative mb-4">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
              <Input type="search" placeholder="Search messages..." className="w-full pl-8" />
            </div>
            <div className="space-y-1">
              <Button variant="ghost" className="w-full justify-start font-normal">
                All Messages
              </Button>
              <Button variant="ghost" className="w-full justify-start font-normal">
                Unread
              </Button>
              <Button variant="ghost" className="w-full justify-start font-normal">
                Clusters
              </Button>
            </div>
          </div>
          <div className="border-t">
            <div className="divide-y">
              <ChatListItem
                name="Sarah Johnson"
                message="Hey, did you finish the assignment?"
                time="2m ago"
                isActive={true}
                unread={2}
              />
              <ChatListItem
                name="Michael Omondi"
                message="Thanks for sharing the notes!"
                time="1h ago"
                isActive={false}
                unread={0}
              />
              <ChatListItem
                name="Web Development Club"
                message="David: When is the next meeting?"
                time="3h ago"
                isActive={false}
                unread={5}
                isGroup={true}
              />
              <ChatListItem
                name="Amina Hassan"
                message="Let's meet at the library tomorrow"
                time="5h ago"
                isActive={false}
                unread={0}
              />
              <ChatListItem
                name="Computer Science Group"
                message="Prof. Kimani: Don't forget the deadline"
                time="Yesterday"
                isActive={false}
                unread={0}
                isGroup={true}
              />
              <ChatListItem
                name="David Mwangi"
                message="Can you help me with the project?"
                time="Yesterday"
                isActive={false}
                unread={0}
              />
            </div>
          </div>
        </div>
        {/* Chat area */}
        <div className="flex flex-1 flex-col bg-gray-50">
          <div className="border-b bg-white p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
                <span className="text-sm font-medium text-blue-700">SJ</span>
              </div>
              <div>
                <div className="font-medium">Sarah Johnson</div>
                <div className="text-xs text-gray-500">Computer Science, UoN • Online</div>
              </div>
            </div>
          </div>
          <div className="flex-1 overflow-auto p-4">
            <div className="space-y-4">
              <div className="flex items-end gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100">
                  <span className="text-xs font-medium text-blue-700">SJ</span>
                </div>
                <div className="rounded-lg rounded-bl-none bg-white p-3 shadow-sm">
                  <p>Hey, did you finish the assignment for tomorrow's class?</p>
                  <div className="mt-1 text-right text-xs text-gray-500">10:30 AM</div>
                </div>
              </div>
              <div className="flex items-end justify-end gap-2">
                <div className="rounded-lg rounded-br-none bg-blue-600 p-3 text-white shadow-sm">
                  <p>Not yet, I'm still working on the last problem. It's quite challenging!</p>
                  <div className="mt-1 text-right text-xs text-blue-100">10:32 AM</div>
                </div>
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100">
                  <span className="text-xs font-medium text-blue-700">JD</span>
                </div>
              </div>
              <div className="flex items-end gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100">
                  <span className="text-xs font-medium text-blue-700">SJ</span>
                </div>
                <div className="rounded-lg rounded-bl-none bg-white p-3 shadow-sm">
                  <p>I can help you with that. Do you want to meet at the library in an hour?</p>
                  <div className="mt-1 text-right text-xs text-gray-500">10:35 AM</div>
                </div>
              </div>
              <div className="flex items-end justify-end gap-2">
                <div className="rounded-lg rounded-br-none bg-blue-600 p-3 text-white shadow-sm">
                  <p>That would be great! Thanks for offering to help.</p>
                  <div className="mt-1 text-right text-xs text-blue-100">10:36 AM</div>
                </div>
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100">
                  <span className="text-xs font-medium text-blue-700">JD</span>
                </div>
              </div>
              <div className="flex items-end gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100">
                  <span className="text-xs font-medium text-blue-700">SJ</span>
                </div>
                <div className="rounded-lg rounded-bl-none bg-white p-3 shadow-sm">
                  <p>No problem! I'll bring my notes too. See you at the main library, second floor?</p>
                  <div className="mt-1 text-right text-xs text-gray-500">10:38 AM</div>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <div className="text-xs text-gray-500">Sarah is typing...</div>
              </div>
            </div>
          </div>
          <div className="border-t bg-white p-4">
            <div className="flex items-center gap-2">
              <Input type="text" placeholder="Type a message..." className="flex-1" />
              <Button size="icon">
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

interface ChatListItemProps {
  name: string
  message: string
  time: string
  isActive: boolean
  unread: number
  isGroup?: boolean
}

function ChatListItem({ name, message, time, isActive, unread, isGroup }: ChatListItemProps) {
  return (
    <div className={`p-3 hover:bg-gray-50 cursor-pointer ${isActive ? "bg-blue-50" : ""}`}>
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
          {isGroup ? (
            <span className="text-sm font-medium text-blue-700">G</span>
          ) : (
            <span className="text-sm font-medium text-blue-700">{name.charAt(0)}</span>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <div className="font-medium truncate">{name}</div>
            <div className="text-xs text-gray-500">{time}</div>
          </div>
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-500 truncate">{message}</div>
            {unread > 0 && (
              <div className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-[10px] font-medium text-white">
                {unread}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
