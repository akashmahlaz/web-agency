import { Star } from "lucide-react"

interface TestimonialCardProps {
  quote: string
  author: string
  results: string
}

export function TestimonialCard({ quote, author, results }: TestimonialCardProps) {
  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6 shadow-sm">
      <div className="flex mb-4">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
        ))}
      </div>
      <blockquote className="text-lg italic mb-6">
        "{quote}"
      </blockquote>
      <div className="border-t pt-4">
        <div className="font-medium">{author}</div>
        <div className="text-sm text-blue-600 dark:text-blue-400 mt-1">
          {results}
        </div>
      </div>
    </div>
  )
}