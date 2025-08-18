# 🛍 Next.js Shopify Storefront Template

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/hashd2035/next-shopify-storefront)

A **production-ready e-commerce foundation** for agencies building Shopify storefronts. Built with [Next.js 15](https://nextjs.org), [TypeScript](https://www.typescriptlang.org), [Tailwind CSS 4](https://tailwindcss.com), [Headless UI](https://headlessui.com), [Shopify Hydrogen React](https://shopify.dev/docs/api/hydrogen-react), and [Shopify Storefront GraphQL API](https://shopify.dev/docs/api/storefront).

![Next.js](https://img.shields.io/badge/Next.js-15.3.3-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1.8-06B6D4)
![License](https://img.shields.io/badge/License-MIT-green)

## 🚀 Features

### **Core E-commerce Functionality**
- ✅ **Product Catalog** - Responsive grid with pagination  
- ✅ **Product Detail Pages** - Variant selection, image display
- ✅ **Shopping Cart** - Add/remove items, quantity management
- ✅ **Checkout Integration** - Seamless Shopify checkout redirect
- ✅ **SEO Optimized** - Dynamic meta tags, structured data
- ✅ **Performance Optimized** - Static generation, image optimization

### **Agency-Ready Features**
- 🎨 **Easy Customization** - Documented customization points with code examples
- 📱 **Mobile-First Design** - Responsive, accessible, professional UI
- 🔧 **TypeScript** - Full type safety with GraphQL code generation
- ⚡ **Modern Stack** - Next.js 15, React 18, Tailwind CSS 4
- 📊 **Analytics Ready** - Google Analytics, Facebook Pixel integration
- 🚀 **Deploy Anywhere** - Vercel, Netlify, custom servers

### **Developer Experience**
- 🛠️ **ESMate Build System** - Streamlined development workflow
- 🎯 **Code Quality** - ESLint, Prettier, TypeScript validation
- 📝 **Comprehensive Documentation** - Agency workflow guides included
- 🔄 **CI/CD Ready** - GitHub Actions for automated deployment

## 📖 Documentation

**For Agencies:**
- [`docs/architecture.md`](./docs/architecture.md) - Technical overview and customization guide
- [`docs/client-discovery-questionnaire.md`](./docs/client-discovery-questionnaire.md) - 50+ questions for client projects
- [`docs/customization-playbook.md`](./docs/customization-playbook.md) - Step-by-step customization with code examples
- [`docs/client-onboarding-checklist.md`](./docs/client-onboarding-checklist.md) - Project execution workflow
- [`docs/technical-handoff-guide.md`](./docs/technical-handoff-guide.md) - Client handoff and training
- [`DEPLOYMENT.md`](./DEPLOYMENT.md) - Deployment and hosting guide

**Quick Start:**
- 📋 Use [`client-discovery-questionnaire.md`](./docs/client-discovery-questionnaire.md) during sales calls
- 🚀 Follow [`client-onboarding-checklist.md`](./docs/client-onboarding-checklist.md) for project execution  
- 🎨 Reference [`customization-playbook.md`](./docs/customization-playbook.md) for implementation
- 📖 Use [`how-to-use-documentation.md`](./docs/how-to-use-documentation.md) for workflow orchestration

If you find this project useful, please **⭐ star** it to show your support!

## 🎯 Quick Start

### 1. Use This Template
```bash
# Use GitHub template feature or clone
git clone https://github.com/hashd2035/next-shopify-storefront.git
cd next-shopify-storefront
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Setup
```bash
# Copy environment variables
cp .env.example .env

# Edit .env with your Shopify credentials
NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN=your-store.myshopify.com
NEXT_PUBLIC_SHOPIFY_STOREFRONT_API_TOKEN=your-storefront-token
NEXT_PUBLIC_SHOPIFY_STOREFRONT_API_VERSION=2025-04
```

### 4. Generate GraphQL Types & Start Development
```bash
npm run codegen
npm run dev
```

Visit `http://localhost:3000` to see your storefront!

## 🚀 Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/hashd2035/next-shopify-storefront)

**Or manual deployment:**
1. Push your repository to GitHub
2. Connect to [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy automatically

See [`DEPLOYMENT.md`](./DEPLOYMENT.md) for detailed deployment instructions.

## 🎨 Customization

### Quick 30-Minute Customization
```css
/* Update brand colors in src/assets/style.css */
@theme {
  --color-primary-500: #your-brand-color;
  --color-primary-600: #darker-brand-color;
}
```

```tsx
// Update hero content in src/sections/hero-section.tsx
// Replace the existing h1 and p tags with:
<>
  <h1>Your Client's Store Name</h1>
  <p>Custom tagline and messaging...</p>
</>
```

See [`docs/customization-playbook.md`](./docs/customization-playbook.md) for complete customization guide.

## 💼 For Agencies

This template includes comprehensive agency documentation:

- **Client Discovery** - 50+ questions for accurate project scoping
- **Project Management** - Step-by-step checklists and workflows  
- **Code Examples** - Copy-paste customization patterns
- **Handoff Guides** - Client training and technical transfer
- **Pricing Guidelines** - Based on customization complexity

Perfect for agencies delivering Shopify storefronts efficiently and professionally.

## 📋 Template Setup

**This project was developed with Node 22 and NPM 10.**<br>

To set up a compatible environment, please download [Volta](https://github.com/volta-cli/volta) and run `volta setup`.

Then, install the project's dependencies.

```bash
npm install
```

## Usage

First, you need to set the below environment variables in the `.env` file or your deployment platforms.

- `NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN`
- `NEXT_PUBLIC_SHOPIFY_STOREFRONT_API_TOKEN`
- `NEXT_PUBLIC_SHOPIFY_STOREFRONT_API_VERSION`

You can follow the [Shopify Storefront GraphQL API](https://shopify.dev/api/storefront/getting-started) documentation to
get Storefront API information.

### Develop

Develop the project in development mode.

```bash
npm run dev
```

### Build

Build the project in production mode.

```bash
npm run build
```

### Start

Start the project in production mode.

```bash
npm run start
```

### Lint & Format

Analyze the code to find problems with `eslint` and `prettier`.

```bash
npm run check
```

Automatically fix problems.

```bash
npm run fix
```

## Visual Studio Code Extensions

To speed up your productivity, you can install these extensions:

- [Eslint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint)
- [Prettier](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode)
- [Visual Studio IntelliCode](https://marketplace.visualstudio.com/items?itemName=VisualStudioExptTeam.vscodeintellicode)
- [Tailwind CSS IntelliSense](https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss)
- [PostCSS Language Support](https://marketplace.visualstudio.com/items?itemName=csstools.postcss)

## Tutorials

- [How Do I Organize a Sustainable Next.js Project?](https://github.com/Maxvien/next-shopify-storefront/issues/68)
- [How Do I Handle Typesafe Modular Data Fetching in Next.js?](https://github.com/Maxvien/next-shopify-storefront/issues/69)
- [How Do I Interact Safely with GraphQL API in Next.js?](https://github.com/Maxvien/next-shopify-storefront/issues/70)
- [How Do I Implement Dynamic Variant Selector for Shopify in Next.js?](https://github.com/Maxvien/next-shopify-storefront/issues/71)

## Related Projects

- **[Shopify Data Faker](https://github.com/Maxvien/shopify-data-faker)** • A Shopify development tool for generating
  dummy store data.
- **[Bootstrap Shopify Theme](https://github.com/Maxvien/bootstrap-shopify-theme/tree/v1)** • A free Shopify Theme built
  with Bootstrap, BEM, Liquid, Sass, ESNext, Theme Tools, ... and Webpack.
- **[Next Shopify Storefront (v2)](https://github.com/Maxvien/next-shopify-storefront/tree/v2)** • A Shopping Cart built
  with TypeScript, Emotion, Next.js, React.js, React Query, Shopify Storefront GraphQL API, ... and Material UI.
- **[Next Shopify Storefront (v1)](https://github.com/Maxvien/next-shopify-storefront/tree/v1)** • A Shopping Cart built
  with TypeScript, NextJS, React, Redux, Apollo Client, Shopify Storefront GraphQL API, ... and Material UI.
