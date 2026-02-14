# Deployment Guide

## Quick Deploy to Vercel (Recommended)

### Prerequisites
- GitHub account
- Vercel account (free tier is fine)

### Steps

#### 1. Create GitHub Repository
```bash
# Navigate to project directory
cd "f:\intern assignment\maya-therapy-site"

# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Dr. Maya Reynolds therapy website"

# Create new repository on GitHub (via web interface)
# Then push to GitHub:
git remote add origin https://github.com/YOUR_USERNAME/maya-therapy-site.git
git branch -M main
git push -u origin main
```

#### 2. Deploy to Vercel

**Option A: Via Vercel CLI**
```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

**Option B: Via Vercel Dashboard** (Easier)
1. Go to https://vercel.com/
2. Sign in with GitHub
3. Click "Add New" → "Project"
4. Import your GitHub repository
5. Vercel auto-detects Next.js → Click "Deploy"
6. Wait 2-3 minutes for deployment

Your site will be live at: `https://maya-therapy-site.vercel.app`

---

## Alternative: Deploy to Netlify

### Steps

1. **Build the site locally**
   ```bash
   npm run build
   ```

2. **Via Netlify CLI**
   ```bash
   # Install Netlify CLI
   npm install -g netlify-cli

   # Login
   netlify login

   # Deploy
   netlify deploy --prod
   ```

3. **Via Netlify Dashboard**
   - Go to https://netlify.com
   - Drop your project folder
   - Or connect GitHub repository

---

## Environment Variables (if needed)

Currently, no environment variables are required. If you add features like:
- Contact forms
- Analytics
- CMS integration

Create `.env.local` file:
```
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

Then add to Vercel/Netlify dashboard under "Environment Variables"

---

## Custom Domain Setup

### Vercel
1. Go to your project dashboard
2. Settings → Domains
3. Add your custom domain
4. Update DNS records:
   - Type: `A` → Value: `76.76.21.21`
   - Type: `CNAME` → Value: `cname.vercel-dns.com`

### Netlify
1. Domain settings
2. Add custom domain
3. Update DNS records as instructed

---

## Performance Optimization (After Deployment)

### 1. Image Optimization
Replace standard `<img>` tags with Next.js `<Image>` component:

```tsx
import Image from 'next/image';

<Image 
  src="/images/hero.jpg" 
  alt="Therapy office" 
  width={500} 
  height={500}
  priority
/>
```

### 2. Analytics Setup
Add Google Analytics or Vercel Analytics:

```bash
npm install @vercel/analytics
```

In `app/layout.tsx`:
```tsx
import { Analytics } from '@vercel/analytics/react';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

### 3. Sitemap Generation
Create `app/sitemap.ts`:

```typescript
import { MetadataRoute } from 'next'
 
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://yourdomain.com',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ]
}
```

---

## Pre-Deployment Checklist

- [ ] All images added to `public/images/` directory
- [ ] Test site locally: `npm run dev`
- [ ] Check mobile responsiveness
- [ ] Test all accordion interactions
- [ ] Verify all copy is accurate
- [ ] Run build successfully: `npm run build`
- [ ] No console errors in browser
- [ ] Update contact information (email, phone)
- [ ] Replace placeholder links in navbar
- [ ] Commit all changes to git
- [ ] Push to GitHub

---

## Submission Checklist

### 1. Live Website Link ✓
Example: `https://maya-therapy-site.vercel.app`

### 2. GitHub Repository ✓
- Make repository public
- Include README.md with setup instructions
- Example: `https://github.com/yourusername/maya-therapy-site`

### 3. Video Walkthrough
- Record 5-10 minute Loom video
- Cover:
  - Desktop walkthrough of all sections
  - Mobile responsive demonstration
  - Explanation of design choices
  - How Dr. Maya's profile information was used
  - Key features and benefits
- Use client-friendly language (non-technical)
- Upload to Loom: https://www.loom.com/
- Get shareable link

### 4. Submit via Form
Submit all three deliverables:
1. Live website URL
2. GitHub repository URL
3. Loom video URL

---

## Troubleshooting

### Build Errors
```bash
# Clear cache and rebuild
rm -rf .next
npm run build
```

### Port Already in Use
```bash
# Kill process on port 3000
npx kill-port 3000

# Or use different port
npm run dev -- -p 3001
```

### Images Not Showing
- Check file paths are correct
- Ensure images are in `public/images/`
- Check file extensions match (.jpg, .png)
- Clear browser cache

### Deployment Failed
- Check build logs in Vercel/Netlify dashboard
- Ensure all dependencies are in `package.json`
- Verify Node version compatibility (18+)

---

## Post-Deployment Testing

After deployment, test:
- [ ] All sections load properly
- [ ] Images display correctly
- [ ] Accordions open/close
- [ ] Mobile navigation works
- [ ] All links are functional
- [ ] Page loads in under 3 seconds
- [ ] No console errors
- [ ] Lighthouse score > 90

---

## Support Resources

- **Next.js Docs**: https://nextjs.org/docs
- **Vercel Support**: https://vercel.com/support
- **Tailwind CSS**: https://tailwindcss.com/docs
- **Deployment Issues**: Check build logs in dashboard

---

Good luck with your submission! 🚀
