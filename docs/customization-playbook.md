# Customization Playbook - Next.js Shopify Storefront

## Purpose
Step-by-step guide for customizing the Next.js Shopify Storefront for client projects. Includes code examples, common patterns, and pricing guidance.

---

## 🎨 **Quick Customization Guide (30 minutes)**

### 1. Brand Colors Implementation
**File:** `src/assets/style.css`
**Time:** 5 minutes

```css
@theme {
  /* Replace these with client brand colors */
  --color-primary-500: #your-brand-color;    /* Main brand color */
  --color-primary-600: #darker-brand-color;  /* Hover states */
  --color-primary-700: #darkest-brand-color; /* Active states */
  
  /* Optional: Add custom brand colors */
  --color-brand-accent: #accent-color;
  --color-brand-secondary: #secondary-color;
}
```

### 2. Logo Integration
**File:** `src/sections/header-section.tsx`  
**Time:** 10 minutes

**Replace ShoppingBagIcon with client logo:**
```tsx
// OLD (line 31):
<ShoppingBagIcon className="h-6 w-6"></ShoppingBagIcon>

// NEW:
<img 
  src="/logo.svg" 
  alt="Client Brand Name" 
  className="h-8 w-auto" 
/>
```

**Don't forget:**
- Add logo file to `public/` directory
- Test light/dark versions if needed
- Adjust height (`h-8`, `h-10`, etc.) based on logo

### 3. Homepage Hero Content
**File:** `src/sections/hero-section.tsx`  
**Time:** 15 minutes

**Update title and tagline (lines 21-24):**
```tsx
<h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
  Your Client's Store Name
</h1>
<p className="mt-6 text-lg leading-8 text-gray-600">
  Custom tagline that speaks to your client's value proposition and target audience.
</p>
```

**Update call-to-action (lines 27-32):**
```tsx
<NextLink
  href="/products"
  className="rounded-md bg-primary-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-primary-500"
>
  Shop [Product Category]
</NextLink>
```

---

## 🛠️ **Moderate Customization (2-4 hours)**

### 1. Navigation Menu Customization
**File:** `src/sections/header-section.tsx`  
**Time:** 30 minutes

**Update menu items (lines 7-12):**
```tsx
const mainMenuItems: { text: string; href: string }[] = [
  { text: "Products", href: "/products" },
  { text: "About", href: "/about" },
  { text: "Collections", href: "/collections" },
  { text: "Contact", href: "/contact" },
];
```

**Create custom pages:**
```bash
# Create new page files
touch src/pages/about.tsx
touch src/pages/contact.tsx
```

### 2. Footer Addition
**File:** `src/layouts/store-layout.tsx`  
**Time:** 1 hour

**Add footer component:**
```tsx
import { HeaderSection } from "@site/sections/header-section";

export function StoreLayout(props: Props) {
  return (
    <>
      <HeaderSection />
      <main className="mx-auto max-w-7xl p-6 lg:px-8">{props.children}</main>
      <footer className="bg-gray-50 border-t">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-sm font-semibold text-gray-900">Company</h3>
              <ul className="mt-4 space-y-2">
                <li><a href="/about" className="text-gray-600 hover:text-gray-900">About</a></li>
                <li><a href="/contact" className="text-gray-600 hover:text-gray-900">Contact</a></li>
              </ul>
            </div>
            {/* Add more footer columns as needed */}
          </div>
        </div>
      </footer>
    </>
  );
}
```

### 3. Product Grid Layout Changes
**File:** `src/sections/product-list-section.tsx`  
**Time:** 45 minutes

**Modify grid layout (line 57):**
```tsx
// 2 columns on mobile, 3 on tablet, 4 on desktop
<div className="mb-10 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-4 xl:gap-x-8">

// OR 1 column mobile, 2 tablet, 3 desktop (for larger products)
<div className="mb-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:gap-x-8">
```

**Add product badges or sale prices:**
```tsx
// Add inside product card loop
{node.compareAtPriceRange && (
  <span className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 text-xs rounded">
    Sale
  </span>
)}
```

### 4. Custom Page Creation Template
**Time:** 30 minutes per page

**Template for new pages:**
```tsx
// src/pages/about.tsx
import { StoreLayout } from "@site/layouts/store-layout";
import { NextSeo } from "@site/utilities/deps";

export default function AboutPage() {
  return (
    <StoreLayout>
      <NextSeo 
        title="About Us - Client Store Name" 
        description="Learn about our story and mission"
      />
      <div className="max-w-4xl mx-auto py-12">
        <h1 className="text-3xl font-bold mb-8">About Us</h1>
        <div className="prose prose-lg">
          {/* Client content here */}
          <p>Client's about content...</p>
        </div>
      </div>
    </StoreLayout>
  );
}
```

---

## 🚀 **Advanced Customization (1-2 days)**

### 1. Product Image Gallery Enhancement
**File:** `src/sections/prouct-single-section.tsx`  
**Time:** 3-4 hours

**Replace single image with gallery:**
```tsx
// Add state for selected image
const [selectedImageIndex, setSelectedImageIndex] = useState(0);
const images = props.data.images.nodes;

// Main image display
<div className="md:basis-6/12">
  <div className="h-full w-full overflow-hidden rounded-lg bg-gray-200">
    <NextImage
      src={images[selectedImageIndex].url}
      alt={images[selectedImageIndex].altText || ""}
      width={images[selectedImageIndex].width as number}
      height={images[selectedImageIndex].height as number}
      className="min-h-[600px] w-full object-cover object-center"
    />
  </div>
  
  {/* Thumbnail gallery */}
  {images.length > 1 && (
    <div className="mt-4 grid grid-cols-4 gap-2">
      {images.map((image, index) => (
        <button
          key={image.id}
          onClick={() => setSelectedImageIndex(index)}
          className={`border-2 rounded ${
            index === selectedImageIndex ? 'border-primary-500' : 'border-gray-200'
          }`}
        >
          <NextImage
            src={image.url}
            alt={image.altText || ""}
            width={100}
            height={100}
            className="w-full h-20 object-cover rounded"
          />
        </button>
      ))}
    </div>
  )}
</div>
```

### 2. Search and Filter Functionality
**File:** `src/sections/product-list-section.tsx`  
**Time:** 4-6 hours

**Add search and filter state:**
```tsx
const [searchTerm, setSearchTerm] = useState('');
const [sortBy, setSortBy] = useState('title');

// Add search input
<div className="mb-6 flex flex-col sm:flex-row gap-4">
  <input
    type="text"
    placeholder="Search products..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
    className="px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
  />
  
  <select
    value={sortBy}
    onChange={(e) => setSortBy(e.target.value)}
    className="px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
  >
    <option value="title">Sort by Name</option>
    <option value="price">Sort by Price</option>
    <option value="created">Sort by Newest</option>
  </select>
</div>
```

### 3. Email Newsletter Signup
**Time:** 2-3 hours

**Create newsletter component:**
```tsx
// src/snippets/newsletter-signup.tsx
import { useState } from "@site/utilities/deps";

export function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    
    try {
      // Integrate with client's email service (Mailchimp, Klaviyo, etc.)
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      
      if (response.ok) {
        setStatus('success');
        setEmail('');
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <div className="bg-primary-50 p-6 rounded-lg">
      <h3 className="text-lg font-semibold mb-2">Stay Updated</h3>
      <p className="text-gray-600 mb-4">Get the latest products and offers.</p>
      
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          required
          className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
        />
        <button
          type="submit"
          disabled={status === 'loading'}
          className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 disabled:opacity-50"
        >
          {status === 'loading' ? 'Signing up...' : 'Sign Up'}
        </button>
      </form>
      
      {status === 'success' && (
        <p className="mt-2 text-green-600">Thank you for signing up!</p>
      )}
      {status === 'error' && (
        <p className="mt-2 text-red-600">Something went wrong. Please try again.</p>
      )}
    </div>
  );
}
```

---

## 💰 **Pricing Guide for Customizations**

### **Basic Package (1-2 weeks) - $2,000-$4,000**
- Brand colors and logo integration
- Homepage hero customization
- Basic footer
- Up to 3 custom pages
- Mobile responsiveness testing
- Basic SEO setup

### **Standard Package (3-4 weeks) - $4,000-$7,000**
- Everything in Basic
- Enhanced product page layout
- Custom navigation menu
- Newsletter signup integration
- Google Analytics setup
- Advanced footer with multiple sections
- Performance optimization

### **Premium Package (5-6 weeks) - $7,000-$12,000**
- Everything in Standard
- Product image galleries
- Search and filter functionality
- Customer account integration
- Advanced SEO optimization
- Multiple custom integrations
- Custom animations and interactions

### **Enterprise Package (6+ weeks) - $12,000+**
- Everything in Premium
- Custom checkout flows
- Advanced inventory management
- Multi-language support
- Complex third-party integrations
- Custom admin features

---

## 🔧 **Common Customization Patterns**

### 1. Adding Social Media Links
```tsx
// In footer or header
const socialLinks = [
  { name: 'Instagram', href: 'https://instagram.com/client', icon: InstagramIcon },
  { name: 'Facebook', href: 'https://facebook.com/client', icon: FacebookIcon },
];

{socialLinks.map((social) => (
  <a key={social.name} href={social.href} className="text-gray-600 hover:text-primary-600">
    <social.icon className="h-5 w-5" />
  </a>
))}
```

### 2. Adding Announcement Bar
```tsx
// Add to top of store-layout.tsx
<div className="bg-primary-600 text-white text-center py-2 text-sm">
  Free shipping on orders over $50! 
  <a href="/shipping" className="underline ml-1">Learn more</a>
</div>
```

### 3. Custom Product Badges
```tsx
// In product list or single product
{product.tags.includes('new') && (
  <span className="absolute top-2 left-2 bg-blue-500 text-white px-2 py-1 text-xs rounded">
    New
  </span>
)}
```

### 4. Loading States
```tsx
// For better UX during API calls
{loading ? (
  <div className="animate-pulse">
    <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
  </div>
) : (
  // Actual content
)}
```

---

## 📋 **Pre-Customization Checklist**

Before starting any customization:

- [ ] Client brand assets collected and organized
- [ ] Content requirements documented
- [ ] Shopify store setup and tested
- [ ] Development environment working
- [ ] Client expectations set and agreed upon
- [ ] Timeline and milestones defined
- [ ] Payment schedule confirmed

---

## 🚨 **Things to Avoid**

### **Technical Gotchas**
- Don't modify files in `src/utilities/storefront/zeus/` (auto-generated)
- Don't remove TypeScript types without replacement
- Don't forget to test mobile responsiveness
- Don't skip the `npm run codegen` step after Shopify changes

### **UX Mistakes**
- Don't make add-to-cart buttons too small on mobile
- Don't remove loading states from async operations
- Don't forget alt text for images
- Don't make navigation too complex

### **Performance Issues**
- Don't add too many large images without optimization
- Don't skip testing page load speeds
- Don't forget to implement proper caching headers
- Don't neglect Core Web Vitals

---

*Use this playbook as your go-to reference for efficient and consistent client customizations.*