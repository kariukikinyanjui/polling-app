import { CreatePollForm } from "@/components/polls/create-poll-form"

export default function CreatePollPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Create a New Poll</h1>
          <p className="mt-2 text-gray-600">
            Share your question with the community and gather opinions
          </p>
        </div>
        
        <div className="flex justify-center">
          <CreatePollForm />
        </div>
      </div>
    </div>
  )
}
