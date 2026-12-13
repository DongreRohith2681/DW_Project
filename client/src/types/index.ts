export type Platform = 
  | 'iOS' 
  | 'Android' 
  | 'Windows' 
  | 'macOS' 
  | 'Linux' 
  | 'Chrome' 
  | 'Firefox' 
  | 'Safari' 
  | 'Edge' 
  | 'Web'

export type PricingCategory = 'Free' | 'Freemium' | 'Paid' | 'Open Source'

export type Category = 
  | 'Screen Time Management'
  | 'Focus and Productivity'
  | 'Notification Management'
  | 'Sleep and Bedtime Routines'
  | 'Privacy and Digital Safety'

export type VerificationStatus = 'Verified' | 'Unverified' | 'Requires Verification'

export interface Resource {
  id: string
  name: string
  description: string
  category: Category
  purpose: string
  platforms: Platform[]
  pricing: PricingCategory
  pricingDetails: string
  isFree: boolean
  isOpenSource: boolean
  privacyRequirements: string
  accessibility: string
  advantages: string[]
  limitations: string[]
  officialUrl: string
  logo?: string
  verificationDate: string
  verificationStatus: VerificationStatus
  sourceUrl: string
}

export interface Feedback {
  id: string
  resourceId: string
  studentName?: string
  email?: string
  rating: number
  message: string
  createdAt: string
}

export interface Suggestion {
  id: string
  suggestedResource: string
  description: string
  submittedAt: string
}

export interface MediaSubmission {
  id: string
  fileUrl: string
  fileType: 'image' | 'video'
  description: string
  approvalStatus: 'pending' | 'approved' | 'rejected'
  submittedAt: string
}

export interface AssessmentAnswer {
  questionId: string
  answer: number
}

export interface AssessmentResult {
  score: number
  category: 'excellent' | 'good' | 'fair' | 'needs-improvement'
  problemAreas: string[]
  recommendations: string[]
  suggestedResources: string[]
}

export interface AssessmentQuestion {
  id: string
  question: string
  description: string
  type: 'scale' | 'multiple-choice'
  options?: { value: number; label: string }[]
  min?: number
  max?: number
  minLabel?: string
  maxLabel?: string
}

export interface GuideStep {
  step: number
  title: string
  description: string
  screenshot?: string
  screenshotAlt?: string
  screenshotPlaceholder?: string
}

export interface SetupGuide {
  id: string
  title: string
  description: string
  category: Category
  introduction: string
  whyUseful: string
  requirements: string[]
  steps: GuideStep[]
  expectedResult: string
  commonProblems: string[]
  troubleshooting: string[]
  estimatedTime: string
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced'
}

export interface NavItem {
  label: string
  href: string
  children?: NavItem[]
}