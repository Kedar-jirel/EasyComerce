'use client'

import { useState } from 'react'
import { Star } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { useDispatch } from 'react-redux'
import { AppDispatch } from '../store/store'
import { submitRating } from '../store/ratingsSlice'
import { useSelector } from 'react-redux'
import { RootState } from '../store/store'


interface RatingAndCommentsProps {
  productId: String
}

export default function RatingAndComments({ productId }: RatingAndCommentsProps) {
  const dispatch = useDispatch<AppDispatch>()
  const comments = useSelector((state: RootState) => 
    state.ratings.comments.filter(comment => comment.productId === productId)
  )
  const [newComment, setNewComment] = useState('')
  const [newRating, setNewRating] = useState(0)

  const averageRating = comments.length > 0
    ? comments.reduce((sum, comment) => sum + comment.rating, 0) / comments.length
    : 0

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault()
    if (newComment.trim() && newRating > 0) {
      dispatch(submitRating({
        productId,
        rating: newRating,
        comment: newComment.trim(),
      }))
      setNewComment('')
      setNewRating(0)
    }
  }

  return (
    <div className="mt-8">
      <h2 className="text-2xl font-bold mb-4">Customer Reviews</h2>
      <div className="flex items-center mb-4">
        <span className="text-3xl font-bold mr-2">{averageRating.toFixed(1)}</span>
        <div className="flex">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              className={`w-6 h-6 ${
                star <= Math.round(averageRating) ? 'text-yellow-400 fill-current' : 'text-gray-300'
              }`}
            />
          ))}
        </div>
        <span className="ml-2 text-gray-600">({comments.length} reviews)</span>
      </div>
      <form onSubmit={handleSubmitComment} className="mb-6">
        <div className="mb-4">
          <label htmlFor="rating" className="block mb-2 font-semibold">
            Your Rating
          </label>
          <div className="flex">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`w-8 h-8 cursor-pointer ${
                  star <= newRating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                }`}
                onClick={() => setNewRating(star)}
              />
            ))}
          </div>
        </div>
        <div className="mb-4">
          <label htmlFor="comment" className="block mb-2 font-semibold">
            Your Review
          </label>
          <textarea
            id="comment"
            rows={4}
            className="w-full px-3 py-2 text-gray-700 border rounded-[6px] focus:outline-none "
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            required
          ></textarea>
        </div>
        <Button
          type="submit"
          className="w-48 bg-brand-vermilion hover:bg-brand-vermilion-dark text-white rounded-lg"
        >
          Submit Review
        </Button>
      </form>
      <div className="space-y-4">
        {comments.map((comment) => (
          <div key={comment.id} className="border-b pb-4">
            <div className="flex items-center mb-2">
              <div className="flex mr-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-4 h-4 ${
                      star <= comment.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="font-semibold">{comment.user}</span>
              <span className="ml-2 text-gray-600 text-sm">{comment.date}</span>
            </div>
            <p className="text-gray-700">{comment.text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

