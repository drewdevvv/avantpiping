# Avant Piping - Professional Plumbing Website

A modern, high-performance website built with Next.js and optimized for Google Ads.

## Features

- ✅ Modern, responsive design
- ✅ SEO optimized with schema markup
- ✅ Google Ads conversion tracking ready
- ✅ Contact form with Resend email integration
- ✅ Cloudflare Pages deployment
- ✅ Fast loading times
- ✅ Mobile-first design

## Tech Stack

- **Framework:** Next.js 14 (React)
- **Styling:** Tailwind CSS
- **Email:** Resend Pro
- **Hosting:** Cloudflare Pages
- **Analytics:** Google Analytics & Google Ads

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Resend Pro account
- Cloudflare account

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Copy `.env.example` to `.env` and add your keys:
   ```bash
   cp .env.example .env
   ```

4. Update environment variables:
   - `RESEND_API_KEY`: Get from [Resend Dashboard](https://resend.com/api-keys)
   - `NEXT_PUBLIC_GA_MEASUREMENT_ID`: Your Google Analytics ID

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Deployment to Cloudflare Pages

### Option 1: GitHub Integration (Recommended)

1. Log in to [Cloudflare Dashboard](https://dash.cloudflare.com)
2. Go to **Workers & Pages** → **Create application** → **Pages**
3. Connect your GitHub repository
4. Configure build settings:
   - **Framework preset:** Next.js
   - **Build command:** `npx @cloudflare/next-on-pages`
   - **Build output directory:** `.vercel/output/static`
5. Add environment variables:
   - `NODE_VERSION=18`
   - `RESEND_API_KEY`
   - `NEXT_PUBLIC_GA_MEASUREMENT_ID`
6. Click **Save and Deploy**

### Option 2: Manual Deployment

```bash
# Build the site
npm run build

# Install Wrangler CLI
npm install -g wrangler

# Login to Cloudflare
wrangler login

# Deploy
npx wrangler pages deploy .vercel/output/static --project-name=avantpiping
```

## Email Setup with Resend

### 1. Verify Your Domain

1. Go to [Resend Dashboard](https://resend.com/domains)
2. Click **Add Domain**
3. Enter `avantpiping.com`
4. Add the DNS records to Cloudflare:
   - Go to Cloudflare → Select your domain → **DNS**
   - Add all DNS records shown by Resend
   - Wait for verification (usually a few minutes)

### 2. Create Professional Email (info@avantpiping.com)

With Resend, you can send emails FROM `info@avantpiping.com`. To receive emails:

**Option A: Cloudflare Email Routing (Free)**

1. In Cloudflare, go to **Email** → **Email Routing**
2. Enable Email Routing
3. Add destination address (your personal email)
4. Create routing rule:
   - Destination: `info@avantpiping.com`
   - Action: Forward to your email

**Option B: Google Workspace or Microsoft 365** (for full inbox)

### 3. Update API Route

Edit `app/api/contact/route.ts` and change:

```typescript
from: 'Avant Piping Website <info@avantpiping.com>',
to: ['info@avantpiping.com'],
```

## Google Ads Setup

### 1. Set Up Google Ads Account

1. Go to [Google Ads](https://ads.google.com)
2. Create a new campaign
3. Set up conversion tracking:
   - Go to **Tools & Settings** → **Conversions**
   - Click **+ New conversion action**
   - Select **Website**
   - Create action for "Contact Form Submission"

### 2. Get Conversion ID

After creating the conversion action, you'll get:
- Conversion ID: `AW-XXXXXXXXX`
- Conversion Label: `XXXXXX`

### 3. Update Website

1. Update `components/ContactForm.tsx`:
   ```typescript
   send_to: 'AW-XXXXXXXXX/XXXXXX'
   ```

2. Update `.env`:
   ```
   NEXT_PUBLIC_GA_MEASUREMENT_ID=AW-XXXXXXXXX
   ```

3. Redeploy to Cloudflare Pages

## Customization

### Update Contact Information

Edit the following files:

- `components/ContactForm.tsx` - Phone number and email
- `components/Footer.tsx` - Contact details
- `components/LocalBusinessSchema.tsx` - Business information for SEO
- `app/layout.tsx` - Meta tags and descriptions

### Update Services

Edit `components/Services.tsx` to add/modify services.

### Change Colors

Edit `tailwind.config.ts` to customize the copper color scheme.

## SEO Checklist

- ✅ Schema.org markup (LocalBusiness)
- ✅ Optimized meta tags
- ✅ Sitemap.xml
- ✅ Robots.txt
- ✅ Fast loading times
- ✅ Mobile responsive
- ✅ Semantic HTML
- ⬜ Add actual business address in schema
- ⬜ Add social media links
- ⬜ Create Google Business Profile
- ⬜ Submit sitemap to Google Search Console

## Performance

This site is optimized for:
- ⚡ Fast initial load
- 📱 Mobile devices
- 🎯 Google Ads conversion tracking
- 🔍 Search engine visibility

## Support

For issues or questions:
- Email: [Your email]
- GitHub Issues: [Repository URL]

## License

© 2024 Avant Piping. All rights reserved.
