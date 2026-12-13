import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Send, CheckCircle, AlertCircle } from 'lucide-react'
import { resourcesData } from '../data/resources'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { submitFeedback } from '../services/resourceService'
import { isSupabaseConfigured } from '../services/supabase'

const feedbackSchema = z.object({
  resourceId: z.string().min(1, 'Please select a resource'),
  studentName: z.string().optional(),
  email: z.string().email('Invalid email address').optional().or(z.literal('')),
  rating: z.string().min(1, 'Please select a rating'),
  message: z.string().min(10, 'Feedback must be at least 10 characters'),
})

type FeedbackForm = z.infer<typeof feedbackSchema>

export function FeedbackPage() {
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'pending' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<FeedbackForm>({
    resolver: zodResolver(feedbackSchema),
  })

  const selectedResourceId = watch('resourceId')

  const onSubmit = async (data: FeedbackForm) => {
    setSubmitStatus('pending')
    setErrorMessage('')

    try {
      if (isSupabaseConfigured()) {
        await submitFeedback({
          resourceId: data.resourceId,
          studentName: data.studentName || undefined,
          email: data.email || undefined,
          rating: Number(data.rating),
          message: data.message,
        })
      } else {
        await new Promise((resolve) => setTimeout(resolve, 800))
      }
      setSubmitStatus('success')
      reset()
    } catch (error) {
      setSubmitStatus('error')
      setErrorMessage('Failed to submit feedback. Please verify your connection and try again.')
    }
  }

  const selectedResource = resourcesData.find(r => r.id === selectedResourceId)

  return (
    <section className="flex-1 bg-gray-500">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <h1 className="text-3xl font-bold text-black mb-2">Student Feedback</h1>
        <p className="text-black mb-8">
          Rate resources, share experiences, and help improve this platform for all students.
        </p>


        {submitStatus === 'success' && (
          <div className="mb-8 p-4 rounded-lg bg-green-50 border border-green-200 flex items-center gap-2 text-green-800">
            <CheckCircle className="h-5 w-5" />
            <span>Thank you! Your feedback has been submitted successfully.</span>
          </div>
        )}

        {submitStatus === 'error' && (
          <div className="mb-8 p-4 rounded-lg bg-red-50 border border-red-200 flex items-center gap-2 text-red-800">
            <AlertCircle className="h-5 w-5" />
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="rounded-xl border border-border/60 bg-white p-6">
            <h2 className="text-lg font-semibold text-black mb-4">Rate a Resource</h2>

            <div className="space-y-4">
              <div>
                <label htmlFor="resourceId" className="block text-sm font-medium text-black mb-1">
                  Resource <span className="text-red-500">*</span>
                </label>
                <select
                  id="resourceId"
                  className="flex h-10 w-full rounded-md border border-border bg-white px-3 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  {...register('resourceId')}
                >
                  <option value="">Select a resource...</option>
                  {resourcesData.map((r) => (
                    <option key={r.id} value={r.id}>{r.name}</option>
                  ))}
                </select>
                {errors.resourceId && <p className="text-sm text-red-500 mt-1">{errors.resourceId.message}</p>}
              </div>

              <div>
                <label htmlFor="rating" className="block text-sm font-medium text-black mb-1">
                  Rating <span className="text-red-500">*</span>
                </label>
                <select
                  id="rating"
                  className="flex h-10 w-full rounded-md border border-border bg-white px-3 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  {...register('rating')}
                >
                  <option value="">Select a rating...</option>
                  <option value="5">5 - Excellent</option>
                  <option value="4">4 - Good</option>
                  <option value="3">3 - Average</option>
                  <option value="2">2 - Poor</option>
                  <option value="1">1 - Very Poor</option>
                </select>
                {errors.rating && <p className="text-sm text-red-500 mt-1">{errors.rating.message}</p>}
              </div>

              <div>
                <label htmlFor="studentName" className="block text-sm font-medium text-black mb-1">
                  Your Name (optional)
                </label>
                <Input id="studentName" placeholder="John Doe" {...register('studentName')} />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-black mb-1">
                  Email (optional, for follow-up)
                </label>
                <Input id="email" type="email" placeholder="student@university.edu" {...register('email')} />
                {errors.email && <p className="text-sm text-red-500 mt-1">{errors.email.message}</p>}
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-black mb-1">
                  Your Feedback <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="message"
                  className="flex min-h-[100px] w-full rounded-md border border-border bg-white px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 placeholder:text-black disabled:cursor-not-allowed disabled:opacity-50"
                  placeholder="Share your experience with this tool... What worked well? What could be improved?"
                  rows={5}
                  {...register('message')}
                />
                {errors.message && <p className="text-sm text-red-500 mt-1">{errors.message.message}</p>}
              </div>
            </div>

            <Button type="submit" className="w-full mt-4" disabled={submitStatus === 'pending'}>
              {submitStatus === 'pending' ? 'Submitting...' : 'Submit Feedback'}
              <Send className="h-4 w-4 ml-2" />
            </Button>
          </div>
        </form>

        {selectedResource && (
          <div className="mt-8 rounded-xl border border-border/60 bg-white p-6">
            <h3 className="font-semibold text-black mb-2">Preview: {selectedResource.name}</h3>
            <p className="text-sm text-black">{selectedResource.description}</p>
            <p className="text-xs text-black mt-2">
              Category: {selectedResource.category} | Pricing: {selectedResource.pricing}
            </p>
          </div>
        )}

        <div className="mt-8 p-4 rounded-lg border border-border/40 bg-white/50">
          <h3 className="font-semibold text-black mb-2">Other Feedback Options</h3>
          <ul className="space-y-1 text-sm text-black">
            <li>• Report incorrect information about a resource</li>
            <li>• Report a broken official website link</li>
            <li>• Suggest a new digital wellness tool</li>
            <li>• Share general platform feedback</li>
          </ul>
          <p className="text-xs text-black mt-2">
            Your email and name are optional and will never be displayed publicly.
          </p>
        </div>
      </div>
    </section>
  )
}