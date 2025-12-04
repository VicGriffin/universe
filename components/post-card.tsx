import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Heart, MessageSquare, Share } from "lucide-react"

interface PostCardProps {
  author: string
  authorRole: string
  timeAgo: string
  content: string
  likes: number
  comments: number
}

export default function PostCard({ author, authorRole, timeAgo, content, likes, comments }: PostCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-start gap-4 p-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
          <span className="text-sm font-medium text-blue-700">{author.charAt(0)}</span>
        </div>
        <div className="grid gap-1">
          <div className="font-semibold">{author}</div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span>{authorRole}</span>
            <span>•</span>
            <span>{timeAgo}</span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-4 pt-0">
        <p>{content}</p>
      </CardContent>
      <CardFooter className="flex items-center justify-between p-4 pt-0">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" className="flex items-center gap-1 text-gray-500 hover:text-blue-600">
            <Heart className="h-4 w-4" />
            <span>{likes}</span>
          </Button>
          <Button variant="ghost" size="sm" className="flex items-center gap-1 text-gray-500 hover:text-blue-600">
            <MessageSquare className="h-4 w-4" />
            <span>{comments}</span>
          </Button>
        </div>
        <Button variant="ghost" size="sm" className="text-gray-500">
          <Share className="h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  )
}
