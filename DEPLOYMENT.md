# 🚀 TrustKit Deployment Guide

## Quick Deploy to Vercel

### 1. Prerequisites

- GitHub account
- Vercel account (free)
- Supabase project setup complete

### 2. Push to GitHub

```bash
cd /Users/evie/.openclaw/workspace/trustkit
git init
git add .
git commit -m "Initial TrustKit build"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/trustkit.git
git push -u origin main
```

### 3. Deploy on Vercel

**Option A: Vercel Dashboard**

1. Go to [vercel.com/new](https://vercel.com/new)
2. Import your GitHub repository
3. Configure project:
   - Framework Preset: Next.js
   - Root Directory: `trustkit` (if monorepo) or leave blank
   - Build Command: `npm run build`
   - Output Directory: `.next`
4. Add Environment Variables:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_service_key
   NEXT_PUBLIC_APP_URL=https://your-app.vercel.app
   ```
5. Click **Deploy**

**Option B: Vercel CLI**

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
cd /Users/evie/.openclaw/workspace/trustkit
vercel

# Follow prompts:
# - Setup and deploy? Yes
# - Which scope? Your account
# - Link to existing project? No
# - Project name? trustkit
# - Directory? ./
# - Override settings? No

# Add environment variables
vercel env add NEXT_PUBLIC_SUPABASE_URL
# Paste your Supabase URL

vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
# Paste your anon key

vercel env add SUPABASE_SERVICE_ROLE_KEY
# Paste your service role key

# Production deploy
vercel --prod
```

### 4. Post-Deployment Setup

1. **Update CORS in Supabase**
   - Go to Supabase Dashboard > Settings > API
   - Add your Vercel domain to allowed origins:
     ```
     https://your-app.vercel.app
     ```

2. **Update Environment Variable**
   - In Vercel Dashboard > Settings > Environment Variables
   - Update `NEXT_PUBLIC_APP_URL` to your production URL

3. **Test the Deployment**
   - Visit your Vercel URL
   - Test form submission: `/submit`
   - Check dashboard: `/dashboard`
   - Verify widget embed: `/demo`

## Custom Domain

### Add Custom Domain to Vercel

1. Go to Project Settings > Domains
2. Add your domain (e.g., `trustkit.com`)
3. Follow DNS configuration instructions
4. Update `NEXT_PUBLIC_APP_URL` environment variable

### DNS Configuration

Add these records to your DNS provider:

```
Type: CNAME
Name: www (or @)
Value: cname.vercel-dns.com
```

## Database Migration

If you need to migrate or backup your Supabase data:

```bash
# Export data
npx supabase db dump -f backup.sql

# Import to new project
npx supabase db reset --db-url postgresql://...
```

## Monitoring & Analytics

### Vercel Analytics

1. Go to Project > Analytics
2. Enable Web Analytics
3. View real-time traffic and performance

### Supabase Monitoring

1. Dashboard > Database > Query Performance
2. Monitor API usage
3. Set up alerts for errors

## Scaling Considerations

### Supabase

- **Free Tier**: 500MB database, 50,000 monthly active users
- **Pro Tier**: 8GB database, 100,000 MAU
- **Pay-as-you-go**: Unlimited

### Vercel

- **Hobby**: Perfect for starting out
- **Pro**: Advanced analytics, team features
- **Enterprise**: Custom limits, SLA

## Troubleshooting

### Build Fails

```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

### Environment Variables Not Working

- Ensure variables are set for Production environment
- Redeploy after adding variables
- Check variable names (no typos)

### Database Connection Issues

- Verify Supabase project is active
- Check RLS policies are correct
- Ensure anon key has proper permissions

### Widget Not Loading

- Update `NEXT_PUBLIC_APP_URL` to production URL
- Check browser console for CORS errors
- Verify `/widget.js` is accessible

## Performance Optimization

### Image Optimization

```typescript
// Use Next.js Image component
import Image from 'next/image'

<Image
  src="/logo.png"
  alt="Logo"
  width={200}
  height={50}
  priority
/>
```

### Caching

```typescript
// app/api/testimonials/route.ts
export const revalidate = 60 // Revalidate every 60 seconds
```

### Edge Functions

```typescript
// app/api/testimonials/route.ts
export const runtime = 'edge' // Deploy to edge for faster response
```

## Backup & Recovery

### Automated Backups

1. Enable Supabase Point-in-Time Recovery (Pro plan)
2. Set up daily database backups
3. Export code to GitHub (version control)

### Manual Backup

```bash
# Code
git push origin main

# Database
npx supabase db dump -f backup-$(date +%Y%m%d).sql
```

## Security Checklist

- [ ] Environment variables secured in Vercel
- [ ] Supabase RLS policies enabled
- [ ] HTTPS enforced (Vercel does this automatically)
- [ ] Rate limiting configured
- [ ] Input validation on all forms
- [ ] CORS configured properly
- [ ] Service role key kept secret (never in client code)

## Support

- **Vercel**: [vercel.com/support](https://vercel.com/support)
- **Supabase**: [supabase.com/support](https://supabase.com/support)
- **Next.js**: [nextjs.org/docs](https://nextjs.org/docs)

---

🎉 **Congratulations!** Your TrustKit app is now live!

Next steps:
1. Share your testimonial collection form
2. Embed widgets on your website
3. Watch the social proof roll in! 📈
