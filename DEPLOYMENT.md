# Deployment Guide - Next.js Shopify Storefront

## 🚀 Quick Deployment to Vercel

### Prerequisites
- GitHub account with this repository
- Vercel account (free tier available)
- Shopify store with Storefront API access

### 1. Fork/Use Template
- Click "Use this template" on GitHub to create your own repository
- Or fork the repository for your agency use

### 2. Deploy to Vercel

#### Option A: One-Click Deploy
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/hashd2035/next-shopify-storefront)

#### Option B: Manual Setup
1. **Connect to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Select "Next.js" framework (auto-detected)

2. **Environment Variables:**
   Add these in Vercel dashboard under Settings → Environment Variables:
   ```
   NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN=your-store.myshopify.com
   NEXT_PUBLIC_SHOPIFY_STOREFRONT_API_TOKEN=your-storefront-token
   NEXT_PUBLIC_SHOPIFY_STOREFRONT_API_VERSION=2025-04
   ```

3. **Deploy:**
   - Click "Deploy"
   - Vercel will automatically build and deploy your site
   - Get your live URL (e.g., `https://your-project.vercel.app`)

### 3. Set up CI/CD (Optional)

For automatic deployments on git push:

1. **Get Vercel Token:**
   - Go to Vercel → Account Settings → Tokens
   - Create new token, copy it

2. **Add GitHub Secrets:**
   Go to your GitHub repo → Settings → Secrets and variables → Actions
   
   Add these secrets:
   ```
   VERCEL_TOKEN=your-vercel-token
   VERCEL_ORG_ID=your-org-id (from Vercel settings)
   VERCEL_PROJECT_ID=your-project-id (from Vercel project settings)
   NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN=your-store.myshopify.com
   NEXT_PUBLIC_SHOPIFY_STOREFRONT_API_TOKEN=your-token
   NEXT_PUBLIC_SHOPIFY_STOREFRONT_API_VERSION=2025-04
   ```

3. **Automatic Deployment:**
   - Push to `main` or `v3` branch triggers production deployment
   - Pull requests create preview deployments

## 🏪 Setting Up Demo Shopify Store

### For Portfolio/Demo Use:
1. **Create Shopify Development Store:**
   - Go to [Shopify Partners](https://partners.shopify.com)
   - Create partner account (free)
   - Create development store
   - Add sample products

2. **Enable Storefront API:**
   - In your Shopify admin: Apps → Manage private apps
   - Create private app
   - Enable Storefront API with these permissions:
     - Read products
     - Read product listings
     - Read customer tags

3. **Get Credentials:**
   - Copy your store domain: `yourstore.myshopify.com`
   - Copy Storefront access token
   - Use API version: `2025-04`

## 🎨 Customizing for Portfolio

### Demo Store Content:
```javascript
// Update hero section with your agency info
// File: src/sections/hero-section.tsx
<h1>Your Agency Portfolio</h1>
<p>Showcasing Next.js Shopify storefronts built for agencies</p>
```

### Portfolio Customization:
- Replace demo products with portfolio-worthy items
- Update branding to showcase your agency capabilities
- Add case study links and client testimonials
- Configure analytics to track portfolio engagement

## 🔧 Alternative Deployment Options

### Netlify:
```yaml
# netlify.toml
[build]
  command = "npm run build"
  publish = ".next"

[build.environment]
  NODE_VERSION = "22"
```

### Railway:
- Connect GitHub repository
- Add environment variables
- Deploy automatically

### Custom VPS:
```bash
# Build and start
npm run build
npm run start

# Use PM2 for production
npm install -g pm2
pm2 start npm --name "shopify-storefront" -- start
```

## 📊 Performance Optimization

### Vercel Specific:
- Images automatically optimized
- Static files cached via CDN
- Edge functions for dynamic content

### General Optimizations:
- Enable static generation for product pages
- Optimize images before upload to Shopify
- Use Shopify CDN for product images
- Configure caching headers

## 🚨 Common Deployment Issues

### Build Failures:
```bash
# Locally test build process
npm run codegen
npm run build

# Check for TypeScript errors
npm run check
```

### Environment Variable Issues:
- Ensure all variables are prefixed with `NEXT_PUBLIC_`
- Verify Shopify credentials are correct
- Check API version compatibility

### Shopify API Limits:
- Development stores have API limits
- Upgrade to paid plan for production use
- Implement proper error handling for rate limits

## 📋 Template Setup Checklist

For creating new client projects:

- [ ] Use this repository as template
- [ ] Update environment variables with client's Shopify credentials
- [ ] Customize branding (colors, logo, content)
- [ ] Deploy to client's preferred hosting platform
- [ ] Set up CI/CD for client's workflow
- [ ] Configure custom domain (if applicable)
- [ ] Set up monitoring and analytics
- [ ] Complete technical handoff using documentation

---

## 🎯 Production Checklist

Before going live with client projects:

- [ ] SSL certificate configured
- [ ] Custom domain connected
- [ ] Analytics tracking setup
- [ ] Error monitoring configured
- [ ] Performance optimized (load time <3s)
- [ ] Mobile responsiveness tested
- [ ] SEO meta tags configured
- [ ] Sitemap generated
- [ ] Security headers configured
- [ ] Backup strategy in place

This guide ensures smooth deployment for both portfolio and client projects!