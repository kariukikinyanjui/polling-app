import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Vote, Users, TrendingUp, Plus } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Welcome to <span className="text-blue-600">Polly</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Create, share, and participate in polls with ease. Get instant insights from your community.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/polls">
              <Button size="lg" className="flex items-center gap-2">
                <Vote className="h-5 w-5" />
                Browse Polls
              </Button>
            </Link>
            <Link href="/polls/create">
              <Button size="lg" variant="outline" className="flex items-center gap-2">
                <Plus className="h-5 w-5" />
                Create Poll
              </Button>
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <Card className="text-center">
            <CardHeader>
              <div className="mx-auto w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Plus className="h-6 w-6 text-blue-600" />
              </div>
              <CardTitle>Create Polls</CardTitle>
              <CardDescription>
                Easily create custom polls with multiple options and categories
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <div className="mx-auto w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <Vote className="h-6 w-6 text-green-600" />
              </div>
              <CardTitle>Vote & Participate</CardTitle>
              <CardDescription>
                Vote on polls and see real-time results with beautiful visualizations
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <div className="mx-auto w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="h-6 w-6 text-purple-600" />
              </div>
              <CardTitle>Track Results</CardTitle>
              <CardDescription>
                Monitor poll performance and analyze voting patterns
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Get Started</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link href="/auth/login">
              <Button variant="outline" className="w-full h-20 flex flex-col gap-2">
                <span className="text-sm">Sign In</span>
                <span className="text-xs text-gray-500">Access your account</span>
              </Button>
            </Link>
            <Link href="/auth/signup">
              <Button variant="outline" className="w-full h-20 flex flex-col gap-2">
                <span className="text-sm">Sign Up</span>
                <span className="text-xs text-gray-500">Create new account</span>
              </Button>
            </Link>
            <Link href="/polls">
              <Button variant="outline" className="w-full h-20 flex flex-col gap-2">
                <span className="text-sm">Browse Polls</span>
                <span className="text-xs text-gray-500">Discover polls</span>
              </Button>
            </Link>
            <Link href="/polls/create">
              <Button variant="outline" className="w-full h-20 flex flex-col gap-2">
                <span className="text-sm">Create Poll</span>
                <span className="text-xs text-gray-500">Start polling</span>
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
