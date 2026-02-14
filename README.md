# Dr. Maya Reynolds Therapy Website

A modern, responsive therapy website built with Next.js and Tailwind CSS, designed for Dr. Maya Reynolds' clinical psychology practice in Santa Monica, CA.

## 🎨 Design Features

- **Color Palette**: Earthy, calming tones
  - Primary: `#3D4F3D` (Forest Green)
  - Background: `#EFE9E1` (Warm Beige)
  - Accent 1: `#D4C4B0` (Tan)
  - Accent 2: `#C9BBA8` (Light Tan)
  - Accent 3: `#8A9179` (Sage Green)

- **Typography**: Poppins (Google Fonts) - Light (300), Regular (400), Medium (500), Semibold (600)

- **Layout**: Based on the Lilac Squarespace template with custom adaptations

## 📋 Required Images

To complete the website, add the following images to the `public/images/` directory:

### Image Files Needed:
1. **hero.jpg** - Hero section (circular image, 500x500px recommended)
2. **intro.jpg** - Intro section image
3. **service1.jpg** - Anxiety & Panic service (circular, 200x200px)
4. **service2.jpg** - Trauma & EMDR service (circular, 200x200px)
5. **service3.jpg** - Burnout & Balance service (circular, 200x200px)
6. **challenges.jpg** - Challenges section image
7. **about.jpg** - Dr. Maya Reynolds portrait (circular, 400x400px)
8. **flowers.jpg** - Decorative element for About section (circular, 250x250px)
9. **office1.jpg** - Office interior photo 1
10. **office2.jpg** - Office interior photo 2
11. **faq.jpg** - FAQ section image

### Image Guidelines:
- Use high-quality, professional images
- Ensure images match the earthy color palette
- Portrait/headshot for Dr. Maya Reynolds
- Office photos from the provided Google Drive folder
- Service images should feel warm, professional, and relevant to mental health

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Add all required images to `public/images/` directory

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📦 Building for Production

```bash
npm run build
npm start
```

## 🌐 Deployment

This website can be deployed to:
- **Vercel** (recommended for Next.js)
- **Netlify**
- **AWS Amplify**
- Any static hosting service

### Deploy to Vercel:
```bash
npx vercel
```

## 📄 Pages & Sections

- **Header** - Navigation with Blog and Contact links
- **Hero** - Main headline with circular image
- **Intro** - Secondary introduction section
- **Services** - Three therapy services with descriptions
- **Challenges** - Client pain points and symptoms
- **About** - Dr. Maya Reynolds bio with portrait
- **Office** - Office location and interior photos (custom section)
- **Background** - Professional credentials (accordion style)
- **FAQ** - Common questions (accordion style)
- **CTA** - Call-to-action section
- **Footer** - Contact info, hours, and links

## 🎯 SEO Optimization

The site includes:
- SEO-optimized meta titles and descriptions
- Location-specific keywords (Santa Monica, CA)
- Service-specific keywords (anxiety therapy, trauma therapy, EMDR, burnout)
- Semantic HTML structure
- Alt text for all images

## 📱 Responsive Design

Fully responsive across:
- Desktop (1920px+)
- Tablet (768px - 1024px)
- Mobile (320px - 767px)

## 🛠️ Tech Stack

- **Framework**: Next.js 14
- **Styling**: Tailwind CSS
- **Font**: Poppins (Google Fonts)
- **Language**: TypeScript
- **Deployment**: Vercel-ready

## 📝 Content Source

All content is derived from Dr. Maya Reynolds' Psychology Today profile, including:
- Specialties and modalities (Anxiety, Trauma, EMDR, Burnout)
- Client demographics (High-achieving adults)
- Practice location (Santa Monica, CA)
- Office details (123th Street 45 W)
- Professional background
- Therapy approaches (CBT, EMDR, mindfulness, somatic)

## 🔧 Customization

To customize:
1. **Colors**: Edit color values in component files (search for `#3D4F3D`, etc.)
2. **Fonts**: Change font in `app/layout.tsx`
3. **Content**: Edit component files in `components/` directory
4. **SEO**: Update metadata in `app/layout.tsx`

## 📞 Contact Information

**Address**: 123th Street 45 W, Santa Monica, CA 90401  
**Hours**: Monday – Friday, 10am – 6pm  
**Email**: contact@drmayareynolds.com  
**Phone**: (555) 555-5555

---

Built for Grow My Therapy Internship Assignment

