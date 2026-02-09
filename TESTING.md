# 🧪 TrustKit Testing & Quality Assurance Plan

## Test Plan Overview

This document outlines comprehensive testing procedures to ensure TrustKit works flawlessly before and after deployment.

## Pre-Deployment Testing

### 1. Build & Compilation Tests

**Status: ✅ PASSED**

```bash
cd /Users/evie/.openclaw/workspace/trustkit
npm run build
```

**Expected Result:**
- Build completes without errors
- No TypeScript errors
- All routes compiled successfully

**Result:** Build successful in 1069.3ms

---

### 2. Development Server Test

**Status: ✅ PASSED**

```bash
npm run dev
```

**Expected Result:**
- Server starts on http://localhost:3000
- No console errors
- Hot reload working

**Result:** Server running on port 3000

---

### 3. Page Rendering Tests

Test all routes load correctly:

#### 3.1 Landing Page (/)

**URL:** http://localhost:3000

**Test Cases:**
- [ ] Page loads without errors
- [ ] Navigation bar displays correctly
- [ ] Hero section renders
- [ ] Features section shows all 6 features
- [ ] Pricing section displays 3 plans
- [ ] CTA buttons are clickable
- [ ] Footer displays
- [ ] Animations work (float, pulse)
- [ ] Responsive on mobile/tablet/desktop
- [ ] Dark mode toggle (if implemented)

**Visual Checks:**
- [ ] Gradient backgrounds render correctly
- [ ] Icons from Lucide React display
- [ ] Typography is consistent
- [ ] Colors match design (violet/indigo theme)
- [ ] Glassmorphism effects work

---

#### 3.2 Testimonial Submit Form (/submit)

**URL:** http://localhost:3000/submit

**Test Cases:**
- [ ] Form loads correctly
- [ ] All input fields present (name, email, company, role, content)
- [ ] Star rating is interactive
- [ ] Required field validation works
- [ ] Email validation works
- [ ] Character counter updates
- [ ] Form submission works
- [ ] Success message displays after submit
- [ ] "Submit Another" button works

**Functional Tests:**
- [ ] Test with all fields filled
- [ ] Test with only required fields (name, rating, content)
- [ ] Test with invalid email
- [ ] Test with empty required fields
- [ ] Test rating selection (all 5 stars)
- [ ] Test long content (500+ characters)

---

#### 3.3 Dashboard (/dashboard)

**URL:** http://localhost:3000/dashboard

**Test Cases:**
- [ ] Dashboard loads
- [ ] Stats cards display (Total, Pending, Approved, Avg Rating)
- [ ] Tab navigation works (All, Pending, Approved)
- [ ] Testimonials list displays
- [ ] Empty state shows when no testimonials
- [ ] Approve/Reject buttons work (when implemented)
- [ ] Widget code modal opens
- [ ] Copy code button works
- [ ] Testimonial cards show all info
- [ ] Rating stars display correctly

**Data Display:**
- [ ] Name and company display
- [ ] Rating shown correctly
- [ ] Content is readable
- [ ] Timestamps formatted
- [ ] Status badges (Approved/Pending)

---

#### 3.4 Demo Page (/demo)

**URL:** http://localhost:3000/demo

**Test Cases:**
- [ ] Page loads
- [ ] Wall widget displays
- [ ] Badge widget displays
- [ ] Carousel widget displays
- [ ] Widget script loads from `/widget.js`
- [ ] Widgets render testimonials
- [ ] Instructions section displays
- [ ] Code examples are readable

---

### 4. API Endpoint Tests

#### 4.1 POST /api/testimonials

**Test with cURL:**

```bash
curl -X POST http://localhost:3000/api/testimonials \
  -H "Content-Type: application/json" \
  -d '{
    "workspace_id": "demo",
    "name": "John Doe",
    "email": "john@example.com",
    "company": "Acme Inc",
    "role": "CEO",
    "rating": 5,
    "content": "Amazing product! Highly recommend."
  }'
```

**Expected Response:**
```json
{
  "success": true,
  "data": { ... }
}
```

**Test Cases:**
- [ ] Valid submission returns 200
- [ ] Missing required fields returns 400
- [ ] Invalid data returns 400
- [ ] Response includes created testimonial

---

#### 4.2 GET /api/testimonials

**Test with cURL:**

```bash
# Get all testimonials
curl http://localhost:3000/api/testimonials?workspace_id=demo

# Get approved only
curl http://localhost:3000/api/testimonials?workspace_id=demo&approved=true
```

**Test Cases:**
- [ ] Returns testimonials array
- [ ] Filters by workspace_id
- [ ] Filters by approved status
- [ ] Missing workspace_id returns 400
- [ ] Ordered by created_at DESC

---

### 5. Widget Embed Tests

#### 5.1 Wall Widget

**Test Page:**
Create `test.html` in `/public`:

```html
<!DOCTYPE html>
<html>
<head>
  <title>Widget Test</title>
</head>
<body>
  <div id="trustkit-widget"></div>
  <script src="http://localhost:3000/widget.js"></script>
  <script>
    TrustKit.init({
      workspaceId: 'demo',
      type: 'wall',
      theme: 'light'
    });
  </script>
</body>
</html>
```

**Test Cases:**
- [ ] Widget loads
- [ ] Testimonials render in grid
- [ ] Hover effects work
- [ ] Responsive design
- [ ] Light theme works
- [ ] Dark theme works

---

#### 5.2 Badge Widget

```javascript
TrustKit.init({
  workspaceId: 'demo',
  type: 'badge',
  theme: 'light'
});
```

**Test Cases:**
- [ ] Badge displays
- [ ] Shows average rating
- [ ] Shows review count
- [ ] Stars render correctly

---

#### 5.3 Carousel Widget

```javascript
TrustKit.init({
  workspaceId: 'demo',
  type: 'carousel',
  theme: 'light',
  autoRotate: true
});
```

**Test Cases:**
- [ ] First testimonial displays
- [ ] Auto-rotation works (if implemented)
- [ ] Manual navigation works (if implemented)

---

### 6. Database Integration Tests

**Prerequisites:**
- Supabase project created
- Tables created (see SCHEMA.md)
- Environment variables set

**Test Cases:**
- [ ] Connection successful
- [ ] Insert testimonial works
- [ ] Query testimonials works
- [ ] RLS policies work
- [ ] Approved filter works
- [ ] Data persists across sessions

---

### 7. Responsive Design Tests

Test on multiple screen sizes:

**Desktop (1920x1080)**
- [ ] All pages render correctly
- [ ] No horizontal scroll
- [ ] Navigation bar fits
- [ ] Grid layouts work

**Tablet (768x1024)**
- [ ] Responsive grid (2 columns)
- [ ] Navigation collapses (if implemented)
- [ ] Forms are usable
- [ ] Widgets adapt

**Mobile (375x667)**
- [ ] Single column layout
- [ ] Touch-friendly buttons
- [ ] Forms are usable
- [ ] Text readable
- [ ] No overflow

---

### 8. Performance Tests

**Metrics to Check:**

```bash
npm run build
# Check build size
```

**Test Cases:**
- [ ] Build size < 500KB (compressed)
- [ ] First Contentful Paint < 1s
- [ ] Time to Interactive < 2s
- [ ] No console errors
- [ ] No memory leaks
- [ ] Smooth animations (60fps)

**Tools:**
- Lighthouse (Chrome DevTools)
- WebPageTest
- GTmetrix

---

### 9. Browser Compatibility Tests

Test on:

- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile Safari (iOS)
- [ ] Chrome Mobile (Android)

**Check:**
- All features work
- Styles render correctly
- No console errors
- Forms submit
- Widgets load

---

### 10. Security Tests

**Test Cases:**
- [ ] XSS protection (try injecting `<script>alert('XSS')</script>`)
- [ ] SQL injection protection (database queries parameterized)
- [ ] CSRF protection (forms use POST with validation)
- [ ] Environment variables not exposed to client
- [ ] Service role key never in client code
- [ ] Input sanitization works

---

## Post-Deployment Testing

### 1. Production URL Tests

After deploying to Vercel, test:

**URL:** https://your-app.vercel.app

- [ ] All pages accessible
- [ ] HTTPS enabled
- [ ] SSL certificate valid
- [ ] No mixed content warnings
- [ ] API routes work
- [ ] Environment variables loaded
- [ ] Database connection works

---

### 2. Widget Embed on External Site

Test embedding on a real website:

```html
<div id="trustkit-widget"></div>
<script src="https://your-app.vercel.app/widget.js"></script>
<script>
  TrustKit.init({
    workspaceId: 'demo',
    type: 'wall',
    theme: 'light'
  });
</script>
```

**Test Cases:**
- [ ] Widget loads from external domain
- [ ] CORS configured correctly
- [ ] No console errors
- [ ] Data fetches successfully
- [ ] Styles apply correctly

---

### 3. End-to-End User Flow

Simulate complete user journey:

1. **As a Business Owner:**
   - [ ] Sign up (if auth implemented)
   - [ ] Create workspace
   - [ ] Get collection form link
   - [ ] Share link
   - [ ] Review submissions
   - [ ] Approve testimonials
   - [ ] Get widget code
   - [ ] Embed on website

2. **As a Customer:**
   - [ ] Click collection link
   - [ ] Fill out form
   - [ ] Submit testimonial
   - [ ] See success message

3. **As a Website Visitor:**
   - [ ] Visit site with embedded widget
   - [ ] See testimonials
   - [ ] Read reviews
   - [ ] Build trust

---

### 4. Load Testing

Test with multiple simultaneous users:

```bash
# Install Apache Bench
brew install apache bench

# Test form submission
ab -n 100 -c 10 -p post.json -T application/json \
  http://localhost:3000/api/testimonials

# Test testimonial fetch
ab -n 1000 -c 50 http://localhost:3000/api/testimonials?workspace_id=demo
```

**Metrics:**
- [ ] No errors at 100 requests/sec
- [ ] Response time < 200ms
- [ ] No database timeouts
- [ ] No rate limiting issues

---

### 5. Monitoring Setup

After deployment, verify:

- [ ] Vercel Analytics enabled
- [ ] Error tracking works
- [ ] Performance metrics visible
- [ ] Real-time logs accessible
- [ ] Supabase dashboard shows activity

---

## Known Issues & Limitations

### Current Limitations:
1. **No Authentication** - Dashboard is public (add auth for production)
2. **No Email Notifications** - Owners not notified of new testimonials
3. **No Video Testimonials** - Text only
4. **No Analytics** - No view/click tracking
5. **Widget Auto-rotate** - Carousel doesn't rotate yet
6. **No Workspace Management** - Single demo workspace

### Future Enhancements:
- User authentication (Supabase Auth)
- Email notifications
- Video testimonial support
- Analytics dashboard
- Multi-workspace support
- Custom branding
- API access
- Import/export

---

## Test Results Summary

**Date:** 2024-02-09
**Tester:** Antigravity Agent
**Version:** 0.1.0

### Overall Status

| Category | Status | Notes |
|----------|--------|-------|
| Build | ✅ PASS | Successful build in 1069ms |
| Dev Server | ✅ PASS | Running on port 3000 |
| TypeScript | ✅ PASS | No type errors |
| Styling | ✅ PASS | Tailwind v4 working |
| API Routes | ⏳ PENDING | Needs Supabase connection |
| Widgets | ⏳ PENDING | Needs testing with data |
| Deployment | ⏳ PENDING | Ready for Vercel |

### Next Steps

1. **Set up Supabase:**
   - Create project
   - Run schema
   - Add environment variables
   - Test database connection

2. **Functional Testing:**
   - Submit test testimonials
   - Verify data persistence
   - Test all widget types
   - Check approval workflow

3. **Deploy to Vercel:**
   - Push to GitHub
   - Connect to Vercel
   - Configure environment variables
   - Test production build

4. **Post-Deployment:**
   - External widget embed test
   - Performance monitoring
   - User acceptance testing
   - Bug fixes as needed

---

## Bug Reporting Template

If you find issues, document them:

```markdown
### Bug Report

**Title:** [Brief description]

**Severity:** Critical | High | Medium | Low

**Steps to Reproduce:**
1. Go to...
2. Click on...
3. See error...

**Expected Behavior:**
[What should happen]

**Actual Behavior:**
[What actually happens]

**Screenshots:**
[If applicable]

**Environment:**
- Browser: Chrome 120
- OS: macOS 14.3
- URL: http://localhost:3000/submit

**Console Errors:**
```
[Paste any console errors]
```
```

---

## Approval Checklist

Before marking as COMPLETE:

- [ ] All pages render correctly
- [ ] Forms work and validate
- [ ] API endpoints tested
- [ ] Widgets display properly
- [ ] Database integration works
- [ ] Build succeeds
- [ ] Deployed to Vercel
- [ ] Production testing complete
- [ ] No critical bugs
- [ ] Documentation complete
- [ ] README updated
- [ ] Deployment guide created

---

**Testing Status:** IN PROGRESS 🔄

Next: Set up Supabase and run full integration tests.
