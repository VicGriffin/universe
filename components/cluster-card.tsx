import { Button } from "@/components/ui/button"
import { Users } from "lucide-react"

interface ClusterCardProps {
  name: string
  members: number
}

export default function ClusterCard({ name, members }: ClusterCardProps) {
  return (
    <div className="flex items-center justify-between rounded-lg border p-3">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-700">
          <Users className="h-5 w-5" />
        </div>
        <div>
          <div className="font-medium">{name}</div>
          <div className="text-xs text-gray-500">{members} members</div>
        </div>
      </div>
      <Button variant="outline" size="sm">
        Join
      </Button>
    </div>
  )
}
