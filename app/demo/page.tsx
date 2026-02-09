import Script from 'next/script'
import { Sparkles } from 'lucide-react'

export default function DemoPage() {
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
              <a
                href="/dashboard"
                className="text-slate-600 hover:text-violet-600 font-medium"
              >
                Dashboard
              </a>
              <a
                href="/submit"
                className="text-slate-600 hover:text-violet-600 font-medium"
              >
                Submit
              </a>
              <a
                href="/"
                className="px-6 py-2.5 rounded-xl gradient-primary text-white font-medium hover:shadow-lg hover:shadow-violet-500/50 transition-all"
              >
                Home
              </a>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Widget Demo
          </h1>
          <p className="text-xl text-slate-600">
            See how TrustKit testimonials look on your website
          </p>
        </div>

        {/* Wall Widget */}
        <div className="mb-16">
          <div className="glass rounded-2xl p-8 mb-6">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Wall Widget</h2>
            <p className="text-slate-600">
              Display all testimonials in a responsive grid layout
            </p>
          </div>
          <div id="trustkit-widget"></div>
        </div>

        {/* Badge Widget */}
        <div className="mb-16">
          <div className="glass rounded-2xl p-8 mb-6">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Badge Widget</h2>
            <p className="text-slate-600">
              Show aggregate rating in a compact badge
            </p>
          </div>
          <div className="glass rounded-2xl p-8 flex items-center justify-center">
            <div id="trustkit-badge"></div>
          </div>
        </div>

        {/* Carousel Widget */}
        <div className="mb-16">
          <div className="glass rounded-2xl p-8 mb-6">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Carousel Widget</h2>
            <p className="text-slate-600">
              Showcase testimonials one at a time with auto-rotation
            </p>
          </div>
          <div className="glass rounded-2xl p-8 flex items-center justify-center">
            <div id="trustkit-carousel"></div>
          </div>
        </div>

        {/* Instructions */}
        <div className="glass rounded-2xl p-8">
          <h3 className="text-xl font-bold text-slate-900 mb-4">How to Add to Your Site</h3>
          <ol className="space-y-3 text-slate-700">
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-violet-600 text-white flex items-center justify-center text-sm font-bold">1</span>
              <span>Add a container element where you want the widget: <code className="px-2 py-1 bg-slate-100 rounded text-sm">&lt;div id="trustkit-widget"&gt;&lt;/div&gt;</code></span>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-violet-600 text-white flex items-center justify-center text-sm font-bold">2</span>
              <span>Include the TrustKit script before your closing &lt;/body&gt; tag</span>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-violet-600 text-white flex items-center justify-center text-sm font-bold">3</span>
              <span>Initialize the widget with your workspace ID</span>
            </li>
          </ol>
          
          <div className="mt-6">
            <a
              href="/dashboard"
              className="inline-block px-6 py-3 rounded-xl gradient-primary text-white font-medium hover:shadow-lg hover:shadow-violet-500/50 transition-all"
            >
              Get Your Embed Code
            </a>
          </div>
        </div>
      </div>

      {/* Load widget script */}
      <Script src="/widget.js" />
      <Script id="trustkit-init" strategy="afterInteractive">
        {`
          // Wall widget
          TrustKit.init({
            workspaceId: 'demo',
            type: 'wall',
            theme: 'light'
          });
          
          // Badge widget
          setTimeout(() => {
            const badge = document.getElementById('trustkit-badge');
            if (badge) {
              const badgeWidget = Object.create(TrustKit);
              badgeWidget.config = {
                workspaceId: 'demo',
                type: 'badge',
                theme: 'light'
              };
              badgeWidget.loadTestimonials = async function() {
                try {
                  const response = await fetch('/api/testimonials?workspace_id=demo&approved=true');
                  const result = await response.json();
                  if (result.success && result.data) {
                    this.renderBadge(badge, result.data);
                  }
                } catch (error) {
                  console.error('Error loading testimonials', error);
                }
              };
              badgeWidget.loadTestimonials();
            }
          }, 100);
          
          // Carousel widget
          setTimeout(() => {
            const carousel = document.getElementById('trustkit-carousel');
            if (carousel) {
              const carouselWidget = Object.create(TrustKit);
              carouselWidget.config = {
                workspaceId: 'demo',
                type: 'carousel',
                theme: 'light'
              };
              carouselWidget.loadTestimonials = async function() {
                try {
                  const response = await fetch('/api/testimonials?workspace_id=demo&approved=true');
                  const result = await response.json();
                  if (result.success && result.data) {
                    this.renderCarousel(carousel, result.data);
                  }
                } catch (error) {
                  console.error('Error loading testimonials', error);
                }
              };
              carouselWidget.loadTestimonials();
            }
          }, 200);
        `}
      </Script>
    </div>
  )
}
