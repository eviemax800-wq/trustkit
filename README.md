# 🌟 TrustKit - Social Proof Made Simple

Beautiful testimonial collection and display platform built with Next.js 15, Supabase, and modern web technologies.

## ✨ Features

- **📝 Easy Collection** - Share a simple link to collect testimonials via beautiful forms
- **⚡ Instant Embedding** - Copy-paste widgets into any website (WordPress, Shopify, custom sites)
- **🎨 Beautiful Widgets** - Gorgeous, responsive widgets (Wall, Carousel, Badge)
- **✅ Full Control** - Review and approve testimonials before they go live
- **🔄 Auto-Update** - New testimonials appear automatically once approved
- **🎯 Multiple Widget Types**:
  - **Wall** - Grid layout showing all testimonials
  - **Carousel** - Rotating single testimonial display
  - **Badge** - Compact aggregate rating display

## 🚀 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Database**: Supabase (PostgreSQL)
- **Styling**: Tailwind CSS v4
- **Language**: TypeScript
- **Deployment**: Vercel
- **Icons**: Lucide React

## 📋 Prerequisites

- Node.js 20+ 
- npm or yarn
- Supabase account (free tier works)
- Vercel account for deployment (optional)

## 🛠️ Setup Instructions

### 1. Clone and Install

```bash
cd trustkit
npm install
```

### 2. Supabase Setup

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to SQL Editor
3. Run the SQL from `SCHEMA.md` to create tables
4. Enable Email Auth in Authentication settings
5. Copy your project URL and anon key

### 3. Environment Variables

Create `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
trustkit/
├── app/
│   ├── api/
│   │   └── testimonials/
│   │       └── route.ts          # API endpoints
│   ├── dashboard/
│   │   └── page.tsx              # Admin dashboard
│   ├── demo/
│   │   └── page.tsx              # Widget demo
│   ├── submit/
│   │   └── page.tsx              # Testimonial form
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Landing page
├── lib/
│   ├── supabase/
│   │   ├── client.ts             # Browser client
│   │   └── server.ts             # Server client
│   ├── types.ts                  # TypeScript types
│   └── utils.ts                  # Utilities
├── public/
│   └── widget.js                 # Embeddable widget
├── SCHEMA.md                     # Database schema
└── README.md
```

## 🎯 Usage

### For Businesses Collecting Testimonials

1. **Sign Up** - Create your workspace
2. **Share Form** - Send customers to `/submit?workspace=your-slug`
3. **Review** - Approve testimonials in dashboard at `/dashboard`
4. **Embed** - Get widget code and add to your website
5. **Profit** - Watch conversions increase! 📈

### For Customers Submitting Testimonials

1. Click the testimonial link
2. Rate your experience (1-5 stars)
3. Fill in name and testimonial
4. Submit - Done! ✅

### Widget Integration

```html
<!-- Add to your website -->
<div id="trustkit-widget"></div>
<script src="https://your-domain.com/widget.js"></script>
<script>
  TrustKit.init({
    workspaceId: 'your-workspace-id',
    type: 'wall',        // 'wall', 'carousel', or 'badge'
    theme: 'light',      // 'light' or 'dark'
    maxItems: 10,        // Max testimonials to show
    autoRotate: true,    // Auto-rotate for carousel
    rotateInterval: 5000 // Rotation speed (ms)
  });
</script>
```

## 🚢 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy! 🎉

```bash
# Or use Vercel CLI
npm i -g vercel
vercel
```

### Manual Deployment

```bash
npm run build
npm start
```

## 🔧 Configuration

### Database Tables

- **workspaces** - User workspaces/accounts
- **testimonials** - Customer testimonials
- **widgets** - Widget configurations

See `SCHEMA.md` for full schema details.

### API Endpoints

- `POST /api/testimonials` - Submit new testimonial
- `GET /api/testimonials?workspace_id=X` - Get all testimonials
- `GET /api/testimonials?workspace_id=X&approved=true` - Get approved only

## 🎨 Customization

### Colors

Edit `app/globals.css` to change the color scheme:

```css
:root {
  --primary: 262 83% 58%;  /* Violet */
  --secondary: 240 4.8% 95.9%;
  /* ... */
}
```

### Widget Styling

Edit `public/widget.js` styles section to customize widget appearance.

## 📊 Features Roadmap

- [x] Landing page
- [x] Testimonial collection form
- [x] Admin dashboard
- [x] Widget embedding (Wall, Badge, Carousel)
- [ ] User authentication
- [ ] Workspace management
- [ ] Custom branding
- [ ] Analytics dashboard
- [ ] Email notifications
- [ ] API access
- [ ] Import/export
- [ ] Video testimonials

## 🐛 Troubleshooting

**Widget not loading?**
- Check console for errors
- Verify workspace_id is correct
- Ensure Supabase URL/keys are set

**Testimonials not saving?**
- Check Supabase RLS policies
- Verify table structure matches schema
- Check API route logs

**Build errors?**
- Clear `.next` folder: `rm -rf .next`
- Reinstall: `rm -rf node_modules && npm install`
- Check Node version: `node -v` (should be 20+)

## 📄 License

MIT License - feel free to use for commercial projects!

## 🤝 Contributing

Contributions welcome! Please open an issue or PR.

## 💬 Support

- Documentation: This README
- Issues: GitHub Issues
- Email: support@trustkit.example

---

Built with ❤️ using Next.js, Supabase, and Tailwind CSS
