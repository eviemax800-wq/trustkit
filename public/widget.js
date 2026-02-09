(function() {
  'use strict';
  
  const TrustKit = {
    config: {},
    
    init: function(options) {
      this.config = {
        workspaceId: options.workspaceId || '',
        type: options.type || 'wall',
        theme: options.theme || 'light',
        maxItems: options.maxItems || 10,
        autoRotate: options.autoRotate !== false,
        rotateInterval: options.rotateInterval || 5000
      };
      
      if (!this.config.workspaceId) {
        console.error('TrustKit: workspaceId is required');
        return;
      }
      
      this.loadTestimonials();
    },
    
    loadTestimonials: async function() {
      try {
        const response = await fetch(
          `${window.location.origin}/api/testimonials?workspace_id=${this.config.workspaceId}&approved=true`
        );
        const result = await response.json();
        
        if (result.success && result.data) {
          this.renderWidget(result.data.slice(0, this.config.maxItems));
        }
      } catch (error) {
        console.error('TrustKit: Error loading testimonials', error);
      }
    },
    
    renderWidget: function(testimonials) {
      const container = document.getElementById('trustkit-widget');
      if (!container) {
        console.error('TrustKit: Container element not found');
        return;
      }
      
      const isDark = this.config.theme === 'dark';
      
      // Base styles
      const styles = `
        .trustkit-widget {
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          max-width: 1200px;
          margin: 0 auto;
          padding: 20px;
        }
        .trustkit-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 20px;
        }
        .trustkit-card {
          background: ${isDark ? 'rgba(0,0,0,0.3)' : 'rgba(255,255,255,0.8)'};
          backdrop-filter: blur(20px);
          border: 1px solid ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'};
          border-radius: 16px;
          padding: 24px;
          transition: all 0.3s ease;
        }
        .trustkit-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
        }
        .trustkit-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
        }
        .trustkit-avatar {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: bold;
          font-size: 18px;
        }
        .trustkit-info h4 {
          margin: 0;
          font-size: 16px;
          font-weight: 600;
          color: ${isDark ? '#fff' : '#1e293b'};
        }
        .trustkit-info p {
          margin: 4px 0 0 0;
          font-size: 14px;
          color: ${isDark ? '#94a3b8' : '#64748b'};
        }
        .trustkit-rating {
          display: flex;
          gap: 4px;
          margin-bottom: 12px;
        }
        .trustkit-star {
          color: #fbbf24;
          font-size: 16px;
        }
        .trustkit-content {
          color: ${isDark ? '#e2e8f0' : '#334155'};
          line-height: 1.6;
          font-size: 15px;
        }
        .trustkit-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 20px;
          background: ${isDark ? 'rgba(0,0,0,0.3)' : 'rgba(255,255,255,0.8)'};
          backdrop-filter: blur(20px);
          border: 1px solid ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'};
          border-radius: 12px;
          font-size: 14px;
          font-weight: 600;
          color: ${isDark ? '#fff' : '#1e293b'};
        }
        .trustkit-badge-stars {
          display: flex;
          gap: 2px;
        }
      `;
      
      // Inject styles
      const styleEl = document.createElement('style');
      styleEl.textContent = styles;
      document.head.appendChild(styleEl);
      
      // Render based on type
      if (this.config.type === 'badge') {
        this.renderBadge(container, testimonials);
      } else if (this.config.type === 'carousel') {
        this.renderCarousel(container, testimonials);
      } else {
        this.renderWall(container, testimonials);
      }
    },
    
    renderWall: function(container, testimonials) {
      const grid = document.createElement('div');
      grid.className = 'trustkit-widget trustkit-grid';
      
      testimonials.forEach(t => {
        const card = this.createTestimonialCard(t);
        grid.appendChild(card);
      });
      
      container.appendChild(grid);
    },
    
    renderBadge: function(container, testimonials) {
      const avgRating = (testimonials.reduce((sum, t) => sum + t.rating, 0) / testimonials.length).toFixed(1);
      
      const badge = document.createElement('div');
      badge.className = 'trustkit-badge';
      badge.innerHTML = `
        <div class="trustkit-badge-stars">
          ${'★'.repeat(Math.round(parseFloat(avgRating)))}
        </div>
        <span>${avgRating} / 5.0 · ${testimonials.length} reviews</span>
      `;
      
      container.appendChild(badge);
    },
    
    renderCarousel: function(container, testimonials) {
      // Simplified carousel - just show first testimonial for now
      const wrapper = document.createElement('div');
      wrapper.className = 'trustkit-widget';
      wrapper.style.maxWidth = '600px';
      
      const card = this.createTestimonialCard(testimonials[0]);
      wrapper.appendChild(card);
      
      container.appendChild(wrapper);
    },
    
    createTestimonialCard: function(testimonial) {
      const card = document.createElement('div');
      card.className = 'trustkit-card';
      
      const stars = '★'.repeat(testimonial.rating) + '☆'.repeat(5 - testimonial.rating);
      
      card.innerHTML = `
        <div class="trustkit-header">
          <div class="trustkit-avatar">${testimonial.name.charAt(0)}</div>
          <div class="trustkit-info">
            <h4>${testimonial.name}</h4>
            ${testimonial.role && testimonial.company ? 
              `<p>${testimonial.role} at ${testimonial.company}</p>` : ''}
          </div>
        </div>
        <div class="trustkit-rating">
          ${stars.split('').map(s => `<span class="trustkit-star">${s}</span>`).join('')}
        </div>
        <div class="trustkit-content">${testimonial.content}</div>
      `;
      
      return card;
    }
  };
  
  // Make TrustKit globally available
  window.TrustKit = TrustKit;
})();
