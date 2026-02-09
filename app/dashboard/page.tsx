'use client'

import { useState, useEffect } from 'react'
import { Star, Check, X, Eye, Code, Sparkles, BarChart3, MessageSquare } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Testimonial } from '@/lib/types'

export default function DashboardPage() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'approved'>('all')
  const [showEmbedCode, setShowEmbedCode] = useState(false)

  useEffect(() => {
    fetchTestimonials()
  }, [])

  const fetchTestimonials = async () => {
    try {
      const response = await fetch('/api/testimonials?workspace_id=demo')
      const result = await response.json()
      if (result.success) {
        setTestimonials(result.data)
      }
    } catch (error) {
      console.error('Error fetching testimonials:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredTestimonials = testimonials.filter(t => {
    if (activeTab === 'pending') return !t.is_approved
    if (activeTab === 'approved') return t.is_approved
    return true
  })

  const stats = {
    total: testimonials.length,
    pending: testimonials.filter(t => !t.is_approved).length,
    approved: testimonials.filter(t => t.is_approved).length,
    avgRating: testimonials.length > 0 
      ? (testimonials.reduce((sum, t) => sum + t.rating, 0) / testimonials.length).toFixed(1)
      : '0'
  }

  const embedCode = `<!-- TrustKit Widget -->
<div id="trustkit-widget"></div>
<script src="${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/widget.js"></script>
<script>
  TrustKit.init({
    workspaceId: 'demo',
    type: 'wall',
    theme: 'light'
  });
</script>`

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-violet-50/30 to-indigo-50">
      {/* Navigation */}
      <nav className="glass border-b border-white/20">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-gradient">TrustKit</span>
            </div>
            
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowEmbedCode(!showEmbedCode)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl glass-dark text-slate-700 font-medium hover:shadow-lg transition-all"
              >
                <Code className="w-4 h-4" />
                Get Widget Code
              </button>
              <a
                href="/submit"
                className="px-4 py-2 rounded-xl gradient-primary text-white font-medium hover:shadow-lg hover:shadow-violet-500/50 transition-all"
              >
                Collection Form
              </a>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <div className="glass rounded-2xl p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-slate-600">Total</span>
              <MessageSquare className="w-5 h-5 text-violet-600" />
            </div>
            <p className="text-3xl font-bold text-slate-900">{stats.total}</p>
          </div>
          <div className="glass rounded-2xl p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-slate-600">Pending</span>
              <Eye className="w-5 h-5 text-orange-600" />
            </div>
            <p className="text-3xl font-bold text-slate-900">{stats.pending}</p>
          </div>
          <div className="glass rounded-2xl p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-slate-600">Approved</span>
              <Check className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-3xl font-bold text-slate-900">{stats.approved}</p>
          </div>
          <div className="glass rounded-2xl p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-slate-600">Avg Rating</span>
              <BarChart3 className="w-5 h-5 text-yellow-600" />
            </div>
            <div className="flex items-center gap-2">
              <p className="text-3xl font-bold text-slate-900">{stats.avgRating}</p>
              <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
            </div>
          </div>
        </div>

        {/* Embed Code Modal */}
        {showEmbedCode && (
          <div className="glass rounded-2xl p-8 mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-slate-900">Widget Embed Code</h3>
              <button
                onClick={() => setShowEmbedCode(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-slate-600 mb-4">
              Copy and paste this code into your website to display your testimonials:
            </p>
            <div className="relative">
              <pre className="bg-slate-900 text-slate-100 p-6 rounded-xl overflow-x-auto text-sm">
                <code>{embedCode}</code>
              </pre>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(embedCode)
                  alert('Code copied to clipboard!')
                }}
                className="absolute top-4 right-4 px-4 py-2 rounded-lg bg-violet-600 text-white text-sm font-medium hover:bg-violet-700 transition-colors"
              >
                Copy Code
              </button>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {[
            { id: 'all', label: 'All' },
            { id: 'pending', label: 'Pending' },
            { id: 'approved', label: 'Approved' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "px-6 py-3 rounded-xl font-medium transition-all",
                activeTab === tab.id
                  ? "gradient-primary text-white shadow-lg shadow-violet-500/50"
                  : "glass-dark text-slate-700 hover:shadow-lg"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Testimonials List */}
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block w-8 h-8 border-4 border-violet-600 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-slate-600 mt-4">Loading testimonials...</p>
          </div>
        ) : filteredTestimonials.length === 0 ? (
          <div className="glass rounded-2xl p-12 text-center">
            <MessageSquare className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-slate-900 mb-2">No testimonials yet</h3>
            <p className="text-slate-600 mb-6">
              Share your collection form to start gathering testimonials
            </p>
            <a
              href="/submit"
              className="inline-block px-6 py-3 rounded-xl gradient-primary text-white font-medium hover:shadow-lg hover:shadow-violet-500/50 transition-all"
            >
              View Collection Form
            </a>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredTestimonials.map((testimonial) => (
              <div key={testimonial.id} className="glass rounded-2xl p-6 hover:shadow-xl transition-all">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-bold text-lg">
                        {testimonial.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">{testimonial.name}</h4>
                      {testimonial.role && testimonial.company && (
                        <p className="text-sm text-slate-600">
                          {testimonial.role} at {testimonial.company}
                        </p>
                      )}
                      <div className="flex items-center gap-1 mt-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={cn(
                              "w-4 h-4",
                              i < testimonial.rating
                                ? "fill-yellow-400 text-yellow-400"
                                : "fill-slate-200 text-slate-200"
                            )}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {testimonial.is_approved ? (
                      <span className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-green-100 text-green-700 text-sm font-medium">
                        <Check className="w-4 h-4" />
                        Approved
                      </span>
                    ) : (
                      <div className="flex gap-2">
                        <button className="px-4 py-2 rounded-lg bg-green-600 text-white text-sm font-medium hover:bg-green-700 transition-colors">
                          Approve
                        </button>
                        <button className="px-4 py-2 rounded-lg bg-red-600 text-white text-sm font-medium hover:bg-red-700 transition-colors">
                          Reject
                        </button>
                      </div>
                    )}
                  </div>
                </div>
                
                <p className="text-slate-700 leading-relaxed">{testimonial.content}</p>
                
                <div className="flex items-center gap-4 mt-4 pt-4 border-t border-slate-200">
                  <span className="text-xs text-slate-500">
                    {new Date(testimonial.created_at).toLocaleDateString()}
                  </span>
                  {testimonial.email && (
                    <span className="text-xs text-slate-500">{testimonial.email}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
