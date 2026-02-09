export interface Testimonial {
  id: string
  workspace_id: string
  name: string
  email?: string
  company?: string
  role?: string
  avatar_url?: string
  rating: number
  content: string
  is_featured: boolean
  is_approved: boolean
  created_at: string
  updated_at: string
}

export interface Workspace {
  id: string
  user_id: string
  name: string
  slug: string
  logo_url?: string
  primary_color: string
  created_at: string
  updated_at: string
}

export interface Widget {
  id: string
  workspace_id: string
  name: string
  type: 'wall' | 'carousel' | 'badge'
  settings: Record<string, any>
  created_at: string
  updated_at: string
}

export interface TestimonialFormData {
  name: string
  email?: string
  company?: string
  role?: string
  rating: number
  content: string
}
