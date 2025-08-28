"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { PollCard } from "@/components/polls/poll-card"
import { Search, Filter, Plus } from "lucide-react"

const mockPolls = [
  {
    id: "1",
    title: "What's your favorite programming language?",
    description: "Let's see which programming language is most popular among developers.",
    createdAt: "2024-01-15T10:00:00Z",
    totalVotes: 156,
    totalParticipants: 89,
    isActive: true,
    category: "Technology"
  },
  {
    id: "2",
    title: "Best pizza topping",
    description: "Settle the debate once and for all - what's the ultimate pizza topping?",
    createdAt: "2024-01-14T15:30:00Z",
    totalVotes: 234,
    totalParticipants: 156,
    isActive: true,
    category: "Food"
  }
]

export default function PollsPage() {
  const [polls] = useState(mockPolls)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  const handleViewPoll = (pollId: string) => {
    console.log("Viewing poll:", pollId)
  }

  const categories = ["all", "Technology", "Food", "Work", "Entertainment"]
  
  const filteredPolls = polls.filter(poll => {
    const matchesSearch = poll.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         poll.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || poll.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">All Polls</h1>
              <p className="mt-2 text-gray-600">
                Discover and participate in polls created by the community
              </p>
            </div>
            <Button className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Create Poll
            </Button>
          </div>
        </div>

        <div className="mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search polls..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Filter className="h-4 w-4 text-gray-400" />
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {categories.map(category => (
                      <option key={category} value={category}>
                        {category === "all" ? "All Categories" : category}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900">
              {filteredPolls.length} {filteredPolls.length === 1 ? 'Poll' : 'Polls'} Found
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPolls.map((poll) => (
              <PollCard
                key={poll.id}
                poll={poll}
                onViewPoll={handleViewPoll}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
