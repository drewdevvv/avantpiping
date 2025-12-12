# Cloudflare Setup Guide for Avant Piping

Complete guide for deploying and configuring avantpiping.com on Cloudflare.

## Prerequisites

- ✅ Domain: avantpiping.com (already purchased on Cloudflare)
- ✅ Resend Pro subscription
- ✅ GitHub account with repository

## Step 1: Cloudflare Pages Deployment

### Method A: GitHub Integration (Recommended)

1. **Connect Repository**
   - Go to [Cloudflare Dashboard](https://dash.cloudflare.com)
   - Navigate to **Workers & Pages**
   - Click **Create application** → **Pages** → **Connect to Git**
   - Select your GitHub account
   - Choose the `avantpiping` repository

2. **Configure Build Settings**
   ```
   Framework preset: Next.js
   Build command: npx @cloudflare/next-on-pages
   Build output directory: .vercel/output/static
   Root directory: /
   Node version: 18 or higher
   ```

3. **Environment Variables**
   Add these in the Cloudflare Pages dashboard:
   ```
   NODE_VERSION=18
   RESEND_API_KEY=your_resend_api_key
   NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
   ```

4. **Deploy**
   - Click **Save and Deploy**
   - Wait for the build to complete (2-3 minutes)

### Method B: Direct Upload

```bash
# Build locally
npm run build

# Deploy with Wrangler
npx wrangler pages deploy .vercel/output/static --project-name=avantpiping
```

## Step 2: Custom Domain Setup

1. **Add Custom Domain**
   - In Cloudflare Pages, go to your project
   - Click **Custom domains** tab
   - Click **Set up a custom domain**
   - Enter: `avantpiping.com`
   - Also add: `www.avantpiping.com`

2. **DNS Configuration** (Auto-configured by Cloudflare Pages)
   - Cloudflare will automatically create CNAME records
   - Verify in **DNS** settings:
     ```
     Type: CNAME
     Name: avantpiping.com
     Target: avantpiping.pages.dev
     Proxy: Enabled (orange cloud)
     ```

3. **SSL/TLS Settings**
   - Go to **SSL/TLS** → **Overview**
   - Select **Full (strict)**
   - Enable **Always Use HTTPS**
   - Enable **Automatic HTTPS Rewrites**

## Step 3: Email Setup

### A. Verify Domain in Resend

1. Go to [Resend Dashboard](https://resend.com/domains)
2. Click **Add Domain**
3. Enter `avantpiping.com`
4. You'll see DNS records to add

### B. Add Resend DNS Records to Cloudflare

1. Go to Cloudflare → **DNS** → **Records**
2. Add all records provided by Resend:

   **SPF Record:**
   ```
   Type: TXT
   Name: @
   Content: v=spf1 include:_spf.resend.com ~all
   ```

   **DKIM Record:**
   ```
   Type: TXT
   Name: resend._domainkey
   Content: [provided by Resend]
   ```

   **DMARC Record:**
   ```
   Type: TXT
   Name: _dmarc
   Content: v=DMARC1; p=none; rua=mailto:info@avantpiping.com
   ```

3. Wait for verification in Resend (5-30 minutes)

### C. Set Up Email Receiving (Cloudflare Email Routing)

1. In Cloudflare, go to **Email** → **Email Routing**
2. Click **Get started** (it's free!)
3. **Destination addresses:**
   - Click **Add destination**
   - Enter your personal email
   - Verify the email

4. **Routing rules:**
   - Click **Create address**
   - Custom address: `info@avantpiping.com`
   - Action: **Send to an email** → Select your personal email
   - Click **Save**

5. **Additional addresses:**
   ```
   contact@avantpiping.com → your personal email
   support@avantpiping.com → your personal email
   admin@avantpiping.com → your personal email
   ```

6. **Catch-all (Optional):**
   - Action: Send to your personal email
   - This catches any email sent to @avantpiping.com

### D. Update API Route

After domain verification in Resend, update:

`app/api/contact/route.ts`:
```typescript
from: 'Avant Piping <info@avantpiping.com>',
to: ['info@avantpiping.com'],
```

Redeploy to Cloudflare Pages.

## Step 4: Performance Optimization

### A. Caching Rules

1. Go to **Caching** → **Configuration**
2. Enable:
   - ✅ **Crawler Hints**
   - ✅ **Always Online**

### B. Speed Optimizations

1. Go to **Speed** → **Optimization**
2. Enable:
   - ✅ **Auto Minify:** JavaScript, CSS, HTML
   - ✅ **Brotli**
   - ✅ **Early Hints**
   - ✅ **Rocket Loader** (Test first - may affect Google Analytics)

### C. Image Optimization

1. Go to **Speed** → **Optimization** → **Image Optimization**
2. Enable **Polish** (Lossless)

## Step 5: Analytics & Monitoring

### A. Cloudflare Web Analytics (Free)

1. Go to **Analytics** → **Web Analytics**
2. Click **Enable Web Analytics**
3. Add the tracking code to your site (optional - you already have Google Analytics)

### B. Cloudflare Access Logs

1. Go to **Analytics** → **Logs**
2. Enable **Logpush** to monitor traffic

## Step 6: Security Settings

### A. Security Level

1. Go to **Security** → **Settings**
2. Set **Security Level:** Medium

### B. Bot Protection

1. Go to **Security** → **Bots**
2. Enable **Bot Fight Mode** (free)

### C. Rate Limiting (Optional)

Protect contact form from spam:

1. Go to **Security** → **WAF** → **Rate limiting rules**
2. Create rule:
   ```
   Rule name: Contact Form Rate Limit
   If incoming requests match:
     - URI Path equals "/api/contact"
   Then take action:
     - Block
     - For 10 minutes
     - When rate exceeds 5 requests per 1 minute
   ```

## Step 7: Google Ads Setup

### A. Create Google Ads Account

1. Go to [ads.google.com](https://ads.google.com)
2. Create account and first campaign

### B. Set Up Conversion Tracking

1. **Tools & Settings** → **Measurement** → **Conversions**
2. Click **+ New conversion action**
3. Select **Website**
4. Set up:
   ```
   Category: Contact
   Conversion name: Contact Form Submission
   Value: Don't use a value
   Count: Every
   Click through conversion window: 30 days
   ```

5. Get your Conversion ID: `AW-XXXXXXXXX/XXXXXX`

### C. Update Website

1. Update `.env`:
   ```
   NEXT_PUBLIC_GA_MEASUREMENT_ID=AW-XXXXXXXXX
   ```

2. Update `components/ContactForm.tsx`:
   ```typescript
   send_to: 'AW-XXXXXXXXX/XXXXXX'
   ```

3. Commit and push changes (auto-deploys to Cloudflare)

## Step 8: Testing

### Email Testing

1. Send test email via contact form
2. Verify receipt at your destination email
3. Check email appears to come from `info@avantpiping.com`

### Performance Testing

Run these tests:
- [Google PageSpeed Insights](https://pagespeed.web.dev/)
- [GTmetrix](https://gtmetrix.com/)

Target scores:
- Performance: 90+
- Accessibility: 100
- Best Practices: 100
- SEO: 100

### Conversion Tracking Testing

1. Fill out contact form
2. Check Google Ads → **Conversions** (may take 24 hours)
3. Use [Google Tag Assistant](https://tagassistant.google.com/)

## Deployment Workflow

After initial setup, updates are automatic:

```bash
# Make changes locally
# Test locally
npm run dev

# Commit and push
git add .
git commit -m "Update description"
git push origin main

# Cloudflare automatically deploys within 2-3 minutes
```

## Environment Variables Reference

Add these to Cloudflare Pages → **Settings** → **Environment variables**:

### Production
```
RESEND_API_KEY=re_xxxxxxxxxxxxx
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX (or AW-XXXXXXXXX)
```

### Preview (Optional - for testing)
Same as production, or use test API keys

## Troubleshooting

### Build Fails

Check build logs in Cloudflare Pages. Common issues:
- Missing dependencies → Run `npm install`
- TypeScript errors → Run `npm run lint`

### Email Not Sending

1. Check Resend domain is verified
2. Check `RESEND_API_KEY` in Cloudflare environment variables
3. Check Cloudflare Functions logs

### Email Not Receiving

1. Check Cloudflare Email Routing is enabled
2. Verify destination email
3. Check spam folder

### Conversion Tracking Not Working

1. Check Google Tag Assistant
2. Verify conversion ID in `ContactForm.tsx`
3. Wait 24-48 hours for data to appear

## Support Resources

- [Cloudflare Pages Docs](https://developers.cloudflare.com/pages/)
- [Cloudflare Email Routing](https://developers.cloudflare.com/email-routing/)
- [Resend Documentation](https://resend.com/docs)
- [Next.js Cloudflare Guide](https://developers.cloudflare.com/pages/framework-guides/nextjs/)

## Cost Breakdown

- **Cloudflare Pages:** Free (500 builds/month)
- **Cloudflare Email Routing:** Free
- **Domain (avantpiping.com):** ~$10/year (already purchased)
- **Resend Pro:** $20/month (you already have this)
- **Total Monthly Cost:** $20

## Next Steps

After deployment:

1. ⬜ Submit sitemap to [Google Search Console](https://search.google.com/search-console)
2. ⬜ Create [Google Business Profile](https://business.google.com)
3. ⬜ Set up social media accounts
4. ⬜ Add actual business information to schema markup
5. ⬜ Start Google Ads campaigns
6. ⬜ Monitor analytics and conversion data

---

Questions? Check the main README.md or create an issue on GitHub.
