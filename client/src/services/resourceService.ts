import { createSupabaseClient } from './supabase'
import type { Resource, Feedback, Suggestion, MediaSubmission, SetupGuide, NavItem, Category, Platform, PricingCategory } from '../types'

// Resources
export async function getResources() {
  const supabase = createSupabaseClient()
  const { data, error } = await supabase
    .from('resources')
    .select('*')
    .order('name', { ascending: true })

  if (error) throw error
  return data as Resource[]
}

export async function getResourceById(id: string) {
  const supabase = createSupabaseClient()
  const { data, error } = await supabase
    .from('resources')
    .select('*')
    .eq('id', id)
    .single()

  if (error) throw error
  return data as Resource
}

export async function searchResources(filters: {
  category?: Category
  platform?: Platform[]
  pricing?: PricingCategory[]
  searchTerm?: string
}) {
  const supabase = createSupabaseClient()
  let query = supabase.from('resources').select('*')

  if (filters.category) {
    query = query.eq('category', filters.category)
  }

  if (filters.platform && filters.platform.length > 0) {
    query = query.overlaps('platforms', filters.platform)
  }

  if (filters.pricing && filters.pricing.length > 0) {
    query = query.in('pricing', filters.pricing)
  }

  if (filters.searchTerm) {
    query = query.or(`name.ilike.%${filters.searchTerm}%,description.ilike.%${filters.searchTerm}%,purpose.ilike.%${filters.searchTerm}%`)
  }

  const { data, error } = await query.order('name', { ascending: true })

  if (error) throw error
  return data as Resource[]
}

// Feedback
export async function submitFeedback(feedback: {
  resourceId: string
  studentName?: string
  email?: string
  rating: number
  message: string
}) {
  const supabase = createSupabaseClient()
  const { data, error } = await supabase
    .from('feedback')
    .insert([{
      resource_id: feedback.resourceId,
      student_name: feedback.studentName,
      email: feedback.email,
      rating: feedback.rating,
      message: feedback.message,
      created_at: new Date().toISOString()
    }] as never)
    .select()
    .single()

  if (error) throw error
  return data as Feedback
}

// Suggestions
export async function submitSuggestion(suggestion: {
  suggestedResource: string
  description: string
}) {
  const supabase = createSupabaseClient()
  const { data, error } = await supabase
    .from('suggestions')
    .insert([{
      suggested_resource: suggestion.suggestedResource,
      description: suggestion.description,
      submitted_at: new Date().toISOString()
    }] as never)
    .select()
    .single()

  if (error) throw error
  return data as Suggestion
}

// Media submissions
export async function submitMediaSubmission(media: {
  fileUrl: string
  fileType: 'image' | 'video'
  description: string
}) {
  const supabase = createSupabaseClient()
  const { data, error } = await supabase
    .from('media_submissions')
    .insert([{
      file_url: media.fileUrl,
      file_type: media.fileType,
      description: media.description,
      approval_status: 'pending',
      submitted_at: new Date().toISOString()
    }] as never)
    .select()
    .single()

  if (error) throw error
  return data as MediaSubmission
}

// Setup guides (static data for now)
export async function getSetupGuides() {
  const supabase = createSupabaseClient()
  const { data, error } = await supabase
    .from('guides')
    .select('*')
    .order('id', { ascending: true })

  if (error) throw error
  return data as SetupGuide[]
}

// Navigation
export async function getNavItems(): Promise<NavItem[]> {
  return [
    { label: 'Home', href: '/' },
    { label: 'Explore Resources', href: '/resources' },
    { label: 'Compare Tools', href: '/compare' },
    { label: 'Wellness Assessment', href: '/assessment' },
    { label: 'Survey Results', href: '/survey' },
    { label: 'Student Feedback', href: '/feedback' },
    { label: 'About', href: '/about' }
  ]
}