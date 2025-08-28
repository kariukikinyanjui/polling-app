"use client"

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Users, Vote } from "lucide-react"

interface Poll {
  id: string
  title: string
  description: string
  createdAt: string
  totalVotes: number
  totalParticipants: number
  isActive: boolean
  category?: string
}

interface PollCardProps {
  poll: Poll
  onViewPoll: (pollId: string) => void
}

export function PollCard({ poll, onViewPoll }: PollCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <CardTitle className="text-lg">{poll.title}</CardTitle>
            <CardDescription className="line-clamp-2">
              {poll.description}
            </CardDescription>
          </div>
          {poll.category && (
            <Badge variant="secondary">{poll.category}</Badge>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            <span>{new Date(poll.createdAt).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center gap-1">
            <Vote className="h-4 w-4" />
            <span>{poll.totalVotes} votes</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="h-4 w-4" />
            <span>{poll.totalParticipants} participants</span>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <div className="flex items-center justify-between w-full">
          <Badge variant={poll.isActive ? "default" : "secondary"}>
            {poll.isActive ? "Active" : "Closed"}
          </Badge>
          <Button onClick={() => onViewPoll(poll.id)}>
            View Poll
          </Button>
        </div>
      </CardFooter>
    </Card>
  )
}
