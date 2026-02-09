'use client'

import { Star, Zap, Shield, Code, ArrowRight, Check, Sparkles } from 'lucide-react'
import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-violet-50/30 to-indigo-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-white/20">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-gradient">TrustKit</span>
            </div>
            
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-slate-600 hover:text-violet-600 font-medium">Features</a>
              <a href="#pricing" className="text-slate-600 hover:text-violet-600 font-medium">Pricing</a>
              <a href="#demo" className="text-slate-600 hover:text-violet-600 font-medium">Demo</a>
            </div>
            
            <div className="flex items-center gap-4">
              <Link 
                href="/login"
                className="text-slate-600 hover:text-violet-600 font-medium"
              >
                Sign In
              </Link>
              <Link
                href="/signup"
                className="px-6 py-2.5 rounded-xl gradient-primary text-white font-medium hover:shadow-lg hover:shadow-violet-500/50 transform hover:-translate-y-0.5 transition-all"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 animate-float">
              <Sparkles className="w-4 h-4 text-violet-600" />
              <span className="text-sm font-medium text-slate-700">
                Trusted by 10,000+ businesses
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-6xl md:text-7xl font-bold text-slate-900 mb-6 leading-tight">
              Turn Customer Love Into{' '}
              <span className="text-gradient">Growth</span>
            </h1>

            {/* Subheadline */}
            <p className="text-xl text-slate-600 mb-12 max-w-2xl mx-auto leading-relaxed">
              Collect, manage, and showcase stunning testimonials that build trust and drive conversions. Setup in under 5 minutes.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <Link
                href="/signup"
                className="w-full sm:w-auto px-8 py-4 rounded-xl gradient-primary text-white font-semibold text-lg hover:shadow-2xl hover:shadow-violet-500/50 transform hover:-translate-y-1 transition-all flex items-center justify-center gap-2"
              >
                Start Free Trial
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="#demo"
                className="w-full sm:w-auto px-8 py-4 rounded-xl glass-dark text-slate-700 font-semibold text-lg hover:shadow-xl transform hover:-translate-y-1 transition-all"
              >
                Watch Demo
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-slate-500">
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-green-500" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-green-500" />
                <span>14-day free trial</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-green-500" />
                <span>Cancel anytime</span>
              </div>
            </div>
          </div>

          {/* Hero Image/Demo */}
          <div className="mt-20 max-w-5xl mx-auto">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-violet-600/20 to-indigo-600/20 rounded-3xl blur-3xl"></div>
              <div className="relative glass rounded-3xl p-8 shadow-2xl">
                <div className="aspect-video bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl flex items-center justify-center">
                  <div className="text-center">
                    <Sparkles className="w-16 h-16 text-violet-400 mx-auto mb-4 animate-pulse-slow" />
                    <p className="text-slate-400">Interactive Demo Preview</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Everything You Need to Build Trust
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Powerful features designed to showcase your customer success stories beautifully
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Star,
                title: "Easy Collection",
                description: "Share a simple link and collect testimonials via beautiful forms. No coding required.",
                color: "from-yellow-500 to-orange-500"
              },
              {
                icon: Zap,
                title: "Instant Embedding",
                description: "Copy-paste widgets into any website. Works with WordPress, Shopify, custom sites.",
                color: "from-violet-500 to-purple-500"
              },
              {
                icon: Shield,
                title: "Full Control",
                description: "Review and approve testimonials before they go live. Your brand, your rules.",
                color: "from-blue-500 to-cyan-500"
              },
              {
                icon: Code,
                title: "Beautiful Widgets",
                description: "Gorgeous, responsive widgets that match your brand. Walls, carousels, and badges.",
                color: "from-pink-500 to-rose-500"
              },
              {
                icon: Sparkles,
                title: "Auto-Update",
                description: "New testimonials appear automatically. Set it and forget it.",
                color: "from-green-500 to-emerald-500"
              },
              {
                icon: Shield,
                title: "Enterprise Ready",
                description: "SSO, custom domains, API access, and priority support included.",
                color: "from-indigo-500 to-violet-500"
              }
            ].map((feature, index) => (
              <div
                key={index}
                className="group glass rounded-2xl p-8 hover:shadow-2xl hover:scale-105 transition-all cursor-pointer"
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-6 bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Start free, scale as you grow. No hidden fees.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                name: "Starter",
                price: "Free",
                description: "Perfect for trying TrustKit",
                features: [
                  "Up to 10 testimonials",
                  "1 widget",
                  "Basic customization",
                  "Email support"
                ],
                cta: "Start Free",
                highlighted: false
              },
              {
                name: "Pro",
                price: "$29",
                description: "For growing businesses",
                features: [
                  "Unlimited testimonials",
                  "Unlimited widgets",
                  "Full customization",
                  "Priority support",
                  "Remove branding",
                  "Custom CSS"
                ],
                cta: "Start Free Trial",
                highlighted: true
              },
              {
                name: "Enterprise",
                price: "Custom",
                description: "For large organizations",
                features: [
                  "Everything in Pro",
                  "SSO & SAML",
                  "Custom domain",
                  "API access",
                  "Dedicated support",
                  "SLA guarantee"
                ],
                cta: "Contact Sales",
                highlighted: false
              }
            ].map((plan, index) => (
              <div
                key={index}
                className={`rounded-2xl p-8 ${
                  plan.highlighted
                    ? 'bg-gradient-to-br from-violet-600 to-indigo-600 shadow-2xl shadow-violet-500/50 scale-105'
                    : 'glass-dark'
                } hover:scale-105 transition-all`}
              >
                <h3 className="text-2xl font-bold text-white mb-2">
                  {plan.name}
                </h3>
                <p className={`text-sm mb-6 ${plan.highlighted ? 'text-white/80' : 'text-slate-400'}`}>
                  {plan.description}
                </p>
                <div className="mb-6">
                  <span className="text-5xl font-bold text-white">{plan.price}</span>
                  {plan.price !== "Free" && plan.price !== "Custom" && (
                    <span className="text-slate-400 ml-2">/month</span>
                  )}
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center gap-3">
                      <Check className={`w-5 h-5 ${plan.highlighted ? 'text-white' : 'text-green-400'}`} />
                      <span className={plan.highlighted ? 'text-white' : 'text-slate-300'}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/signup"
                  className={`block w-full py-3 rounded-xl font-semibold text-center transition-all ${
                    plan.highlighted
                      ? 'bg-white text-violet-600 hover:bg-slate-100'
                      : 'bg-violet-600 text-white hover:bg-violet-700'
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="glass rounded-3xl p-12 md:p-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              Ready to Build Trust?
            </h2>
            <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
              Join thousands of businesses using TrustKit to showcase their customer success stories.
            </p>
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl gradient-primary text-white font-semibold text-lg hover:shadow-2xl hover:shadow-violet-500/50 transform hover:-translate-y-1 transition-all"
            >
              Start Your Free Trial
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gradient">TrustKit</span>
            </div>
            
            <div className="flex items-center gap-6 text-sm text-slate-600">
              <a href="#" className="hover:text-violet-600">Privacy</a>
              <a href="#" className="hover:text-violet-600">Terms</a>
              <a href="#" className="hover:text-violet-600">Docs</a>
              <a href="#" className="hover:text-violet-600">Support</a>
            </div>
            
            <p className="text-sm text-slate-500">
              © 2024 TrustKit. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
