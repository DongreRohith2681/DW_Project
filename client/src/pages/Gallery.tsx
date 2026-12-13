import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Upload, CheckCircle, AlertCircle, Film, AppWindow } from 'lucide-react'
import { Button } from '../components/ui/button'

interface MediaItem {
  id: string
  type: 'image' | 'video'
  title: string
  description: string
  status: 'approved' | 'pending'
}

const mediaSchema = z.object({
  file: z.instanceof(FileList).refine(f => f.length > 0, 'Please select a file'),
  fileType: z.enum(['image', 'video']),
  description: z.string().min(10, 'Description must be at least 10 characters'),
})

type MediaForm = z.infer<typeof mediaSchema>

const mediaTypes = [
  { value: 'image', label: 'App screen or infographic', icon: AppWindow },
  { value: 'video', label: 'Awareness video or animation', icon: Film },
]

const sampleMedia: MediaItem[] = [
  { id: '1', type: 'image', title: 'Digital Wellness Infographic', description: 'Student-created infographic about screen time statistics', status: 'approved' },
  { id: '2', type: 'video', title: 'Focus Session Demo', description: 'Short video demonstrating Pomodoro technique', status: 'approved' },
  { id: '3', type: 'image', title: 'App Screenshot - Screen Time', description: 'iOS Screen Time dashboard overview', status: 'approved' },
]

export function GalleryPage() {
  const [submissions, setSubmissions] = useState<MediaItem[]>([
    ...sampleMedia,
    { id: '4', type: 'image', title: 'My Study Setup', description: 'Distraction-free workspace', status: 'pending' },
  ])
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'pending' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<MediaForm>({
    resolver: zodResolver(mediaSchema),
  })

  const onSubmit = async (data: MediaForm) => {
    setSubmitStatus('pending')
    setErrorMessage('')

    try {
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      const newSubmission: MediaItem = {
        id: Date.now().toString(),
        type: data.fileType,
        title: data.file[0].name,
        description: data.description,
        status: 'pending',
      }
      setSubmissions(prev => [newSubmission, ...prev])
      setSubmitStatus('success')
    } catch (error) {
      setSubmitStatus('error')
      setErrorMessage('Upload failed. Please try again.')
    }
  }

  const fileType = watch('fileType')

  return (
    <section className="flex-1  bg-gray-500 ">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Student Media Gallery</h1>
        <p className="text-black mb-8 max-w-2xl">
          Browse student-created content and submit your own digital wellness awareness materials.
        </p>

        {submitStatus === 'success' && (
          <div className="mb-8 p-4 rounded-lg bg-green-50 border border-green-200 flex items-center gap-2 text-green-800">
            <CheckCircle className="h-5 w-5" />
            <span>Submitted for review! It will appear after admin approval.</span>
          </div>
        )}

        {submitStatus === 'error' && (
          <div className="mb-8 p-4 rounded-lg bg-red-50 border border-red-200 flex items-center gap-2 text-red-800">
            <AlertCircle className="h-5 w-5" />
            <span>{errorMessage}</span>
          </div>
        )}

        <div className="rounded-xl border border-border/60 bg-background p-6 mb-8">
          <h2 className="text-lg font-semibold text-foreground mb-4">Submit Media</h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">
                  File Type <span className="text-red-500">*</span>
                </label>
                <select
                  className="flex h-10 w-full rounded-md border border-border bg-background px-3 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  {...register('fileType')}
                >
                  <option value="">Select type</option>
                   {mediaTypes.map((type) => <option key={type.value} value={type.value}>{type.label}</option>)}
                </select>
                {errors.fileType && <p className="text-sm text-red-500 mt-1">{errors.fileType.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">
                  File (max 50MB) <span className="text-red-500">*</span>
                </label>
                <input
                  type="file"
                  className="flex h-10 w-full rounded-md border border-border bg-background px-3 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  {...register('file')}
                  accept={fileType === 'image' ? 'image/*' : fileType === 'video' ? 'video/*' : 'image/*,video/*'}
                />
                {errors.file && <p className="text-sm text-red-500 mt-1">{errors.file.message}</p>}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-1">
                Description <span className="text-red-500">*</span>
              </label>
              <textarea
                 className="flex min-h-[80px] w-full rounded-md border border-border bg-background px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 placeholder:text-black disabled:cursor-not-allowed disabled:opacity-50"
                 placeholder="Describe your video, animation, app screen or infographic. Do not include names, email addresses, notifications or other personal information."
                 rows={3}
                 {...register('description')}
               />
              {errors.description && <p className="text-sm text-red-500 mt-1">{errors.description.message}</p>}
            </div>

            <Button type="submit" disabled={submitStatus === 'pending'}>
              {submitStatus === 'pending' ? 'Uploading...' : 'Submit for Review'}
              <Upload className="h-4 w-4 ml-2" />
            </Button>
          </form>

           <p className="text-xs text-black mt-4">
             Submit awareness videos, educational animations, app screens or infographics. Every submission requires admin approval before public display. Files limited to 50MB. Images: JPG, PNG, WebP. Videos: MP4, WebM. Remove personal information before uploading.
           </p>
         </div>

         <div className="grid gap-4 md:grid-cols-3">
           {submissions.filter((submission) => submission.status === 'approved').map((submission) => (
             <article key={submission.id} className="rounded-xl border border-border/60 bg-white p-5 shadow-sm">
               <div className="flex items-center gap-2 text-sm font-semibold text-black"><span className="rounded-full bg-emerald-100 p-2 text-emerald-700">{submission.type === 'image' ? <AppWindow className="h-4 w-4" /> : <Film className="h-4 w-4" />}</span>{submission.title}</div>
               <p className="mt-3 text-sm text-black">{submission.description}</p>
             </article>
           ))}
         </div>
       </div>
    </section>
  )
}