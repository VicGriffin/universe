import { User } from "lucide-react"

interface TestimonialCardProps {
  quote: string
  name: string
  role: string
}

export default function TestimonialCard({ quote, name, role }: TestimonialCardProps) {
  return (
    <div className="flex flex-col p-6 bg-white rounded-xl shadow-sm border border-gray-100">
      <div className="flex-1">
        <p className="text-gray-600 italic mb-4">"{quote}"</p>
      </div>
      <div className="flex items-center gap-3 mt-4 pt-4 border-t border-gray-100">
        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-100 text-blue-700">
          <User className="h-5 w-5" />
        </div>
        <div>
          <p className="font-medium">{name}</p>
          <p className="text-sm text-gray-500">{role}</p>
        </div>
      </div>
    </div>
  )
}
