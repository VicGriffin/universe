import { Button } from "@/components/ui/button"
import { Calendar, MapPin } from "lucide-react"

interface EventCardProps {
  title: string
  date: string
  location: string
}

export default function EventCard({ title, date, location }: EventCardProps) {
  return (
    <div className="flex items-center justify-between rounded-lg border p-3">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-700">
          <Calendar className="h-5 w-5" />
        </div>
        <div>
          <div className="font-medium">{title}</div>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <span>{date}</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <MapPin className="h-3 w-3" /> {location}
            </span>
          </div>
        </div>
      </div>
      <Button variant="outline" size="sm">
        RSVP
      </Button>
    </div>
  )
}
