"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const mockPoll = {
  id: "1",
  title: "What's your favorite programming language?",
  description: "Let's see which programming language is most popular among developers.",
  category: "Technology",
  options: [
    { id: "1", text: "JavaScript" },
    { id: "2", text: "Python" },
    { id: "3", text: "TypeScript" }
  ]
}

export default function PollDetailPage({ params }: { params: { id: string } }) {
  const [poll] = useState(mockPoll)
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [hasVoted, setHasVoted] = useState(false)

  const handleVote = () => {
    if (selectedOption) {
      setHasVoted(true)
      console.log("Voting for option:", selectedOption)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <Badge variant="secondary" className="mb-2">
            {poll.category}
          </Badge>
          <h1 className="text-3xl font-bold text-gray-900">{poll.title}</h1>
          <p className="mt-2 text-gray-600">{poll.description}</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Vote</CardTitle>
            <CardDescription>
              Select your preferred option below
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {poll.options.map((option) => (
              <div key={option.id} className="flex items-center gap-3">
                {!hasVoted ? (
                  <input
                    type="radio"
                    name="poll-option"
                    id={option.id}
                    value={option.id}
                    checked={selectedOption === option.id}
                    onChange={(e) => setSelectedOption(e.target.value)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                  />
                ) : (
                  <div className="h-4 w-4 rounded-full bg-blue-600 flex items-center justify-center">
                    <div className="h-2 w-2 rounded-full bg-white"></div>
                  </div>
                )}
                <label htmlFor={option.id} className="text-sm font-medium">
                  {option.text}
                </label>
              </div>
            ))}
            
            {!hasVoted && (
              <Button 
                onClick={handleVote} 
                disabled={!selectedOption}
                className="w-full mt-6"
              >
                Submit Vote
              </Button>
            )}
            
            {hasVoted && (
              <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-md">
                <p className="text-green-800 text-sm">
                  Thank you for voting! Your response has been recorded.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
