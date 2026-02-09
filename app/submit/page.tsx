'use client'

import { useState } from 'react'
import { Star, Sparkles, CheckCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function SubmitTestimonialPage() {
  const [rating, setRating] = useState(5)
  const [hoverRating, setHoverRating] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    role: '',
    content: ''
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch('/api/testimonials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          rating,
          workspace_id: 'demo' // This would come from URL params in production
        })
      })

      if (response.ok) {
        setSubmitted(true)
      }
    } catch (error) {
      console.error('Error submitting testimonial:', error)
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-violet-50/30 to-indigo-50 flex items-center justify-center p-6">
        <div className="max-w-md w-full glass rounded-3xl p-12 text-center">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center mx-auto mb-6 animate-bounce">
            <CheckCircle className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-4">
            Thank You! 🎉
          </h1>
          <p className="text-slate-600 mb-8 leading-relaxed">
            Your testimonial has been submitted successfully. We appreciate you taking the time to share your experience!
          </p>
          <button
            onClick={() => {
              setSubmitted(false)
              setFormData({ name: '', email: '', company: '', role: '', content: '' })
              setRating(5)
            }}
            className="px-6 py-3 rounded-xl gradient-primary text-white font-medium hover:shadow-lg hover:shadow-violet-500/50 transition-all"
          >
            Submit Another
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-violet-50/30 to-indigo-50 py-12 px-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 animate-float">
            <Sparkles className="w-4 h-4 text-violet-600" />
            <span className="text-sm font-medium text-slate-700">
              We'd love to hear from you
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Share Your Experience
          </h1>
          <p className="text-lg text-slate-600">
            Your feedback helps us improve and helps others make informed decisions
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="glass rounded-3xl p-8 md:p-12 shadow-xl">
          {/* Rating */}
          <div className="mb-8">
            <label className="block text-sm font-semibold text-slate-900 mb-3">
              How would you rate your experience? *
            </label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setRating(value)}
                  onMouseEnter={() => setHoverRating(value)}
                  onMouseLeave={() => setHoverRating(0)}
                  className="group transition-transform hover:scale-110"
                >
                  <Star
                    className={cn(
                      "w-10 h-10 transition-all",
                      (hoverRating || rating) >= value
                        ? "fill-yellow-400 text-yellow-400"
                        : "fill-slate-200 text-slate-300"
                    )}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Name */}
          <div className="mb-6">
            <label htmlFor="name" className="block text-sm font-semibold text-slate-900 mb-2">
              Your Name *
            </label>
            <input
              id="name"
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-violet-600 focus:ring-2 focus:ring-violet-600/20 outline-none transition-all bg-white"
              placeholder="John Doe"
            />
          </div>

          {/* Email */}
          <div className="mb-6">
            <label htmlFor="email" className="block text-sm font-semibold text-slate-900 mb-2">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-violet-600 focus:ring-2 focus:ring-violet-600/20 outline-none transition-all bg-white"
              placeholder="john@example.com"
            />
            <p className="text-xs text-slate-500 mt-1">Optional - We'll never spam you</p>
          </div>

          {/* Company & Role */}
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <label htmlFor="company" className="block text-sm font-semibold text-slate-900 mb-2">
                Company
              </label>
              <input
                id="company"
                type="text"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-violet-600 focus:ring-2 focus:ring-violet-600/20 outline-none transition-all bg-white"
                placeholder="Acme Inc."
              />
            </div>
            <div>
              <label htmlFor="role" className="block text-sm font-semibold text-slate-900 mb-2">
                Role
              </label>
              <input
                id="role"
                type="text"
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-violet-600 focus:ring-2 focus:ring-violet-600/20 outline-none transition-all bg-white"
                placeholder="CEO"
              />
            </div>
          </div>

          {/* Testimonial */}
          <div className="mb-8">
            <label htmlFor="content" className="block text-sm font-semibold text-slate-900 mb-2">
              Your Testimonial *
            </label>
            <textarea
              id="content"
              required
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              rows={6}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-violet-600 focus:ring-2 focus:ring-violet-600/20 outline-none transition-all resize-none bg-white"
              placeholder="Tell us about your experience..."
            />
            <p className="text-xs text-slate-500 mt-1">
              {formData.content.length} characters
            </p>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-xl gradient-primary text-white font-semibold text-lg hover:shadow-2xl hover:shadow-violet-500/50 transform hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Submitting...' : 'Submit Testimonial'}
          </button>

          <p className="text-xs text-center text-slate-500 mt-4">
            By submitting, you agree that your testimonial may be used for marketing purposes
          </p>
        </form>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-sm text-slate-500">
            Powered by{' '}
            <a href="/" className="text-violet-600 font-medium hover:underline">
              TrustKit
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
