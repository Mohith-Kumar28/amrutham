# Amrutham - Village Homemade Products E-commerce

A premium e-commerce website for authentic homemade village products including pickles, powders, instant mixes, honey, and ghee.

## Features

- 🏺 **Product Catalog**: Browse products by categories and flavor profiles
- 🔍 **Advanced Filtering**: Filter by category, flavor, price, and search
- 🛒 **Shopping Cart**: Add products to cart with quantity management
- 💬 **WhatsApp Checkout**: Order directly through WhatsApp
- 📱 **Responsive Design**: Optimized for all devices
- 🎨 **Premium UI**: Elegant village-inspired aesthetic
- 🔧 **CMS Integration**: Easy content management with Sanity
- 🚀 **SEO Optimized**: Meta tags, structured data, sitemap

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **CMS**: Sanity.io
- **State Management**: Zustand
- **Animations**: Framer Motion
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ installed
- pnpm package manager
- Sanity account (project ID: u2stmop5)

### Installation

1. Clone the repository and install dependencies:

\`\`\`bash
pnpm install
\`\`\`

2. Create a \`.env.local\` file in the root directory:

\`\`\`env
NEXT_PUBLIC_SANITY_PROJECT_ID=u2stmop5
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-01-01
NEXT_PUBLIC_WHATSAPP_NUMBER=919876543210

# Required for seeding demo data
SANITY_API_TOKEN=your_sanity_token_here
\`\`\`

Replace the WhatsApp number with your actual number (include country code).

To get your Sanity API token:
1. Visit https://www.sanity.io/manage/personal/tokens
2. Create a new token with **Editor** permissions
3. Copy the token and add it to \`.env.local\`

3. Seed demo data (optional but recommended for testing):

\`\`\`bash
pnpm seed
\`\`\`

This will create:
- ✅ 5 Categories (Pickles, Powders, Honey, Ghee, Instant Mixes)
- ✅ 6 Flavor Profiles (Spicy, Sour, Sweet, Tangy, Mild, Aromatic)
- ✅ 12 Demo Products with details
- ✅ Homepage content
- ✅ Site settings

**Note**: After seeding, you'll need to upload product images through the Sanity Studio.

4. Run the development server:

\`\`\`bash
pnpm dev
\`\`\`

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Accessing Sanity Studio

1. Navigate to [http://localhost:3000/studio](http://localhost:3000/studio)
2. Sign in with your Sanity credentials
3. Start adding products, categories, and content

## Content Management

### Demo Products

If you ran \`pnpm seed\`, your Sanity database now includes 12 demo products:

**Pickles:**
- Mango Pickle (Spicy, Tangy)
- Lemon Pickle (Sour, Spicy)
- Gongura Pickle (Sour, Spicy)

**Powders:**
- Sambar Powder (Aromatic, Mild)
- Rasam Powder (Spicy, Aromatic)
- Garam Masala (Aromatic, Mild)

**Honey:**
- Pure Forest Honey (Sweet, Aromatic)
- Eucalyptus Honey (Sweet, Aromatic)

**Ghee:**
- Desi Cow Ghee (Aromatic, Mild)
- Buffalo Ghee (Aromatic, Mild)

**Instant Mixes:**
- Idli Dosa Batter Mix (Mild)
- Pesarattu Mix (Mild)

### Adding Products

1. Go to Sanity Studio at \`/studio\`
2. Create categories and flavor profiles first (or use the seeded ones)
3. Add products with:
   - Images (required)
   - Name, description, price
   - Category and flavor profiles
   - Ingredients and health benefits
   - Maker information
   - Shelf life and packaging date
   - Pairing products

### Setting Up Homepage Content

1. Create a "Homepage" document in Sanity
2. Add hero section content
3. Add story section with images/videos
4. Configure making process steps
5. Add testimonials (optional)
6. Set SEO metadata

### Site Settings

1. Create a "Settings" document in Sanity
2. Add site name and logo
3. Configure contact information
4. Set WhatsApp number
5. Add social media links
6. Configure footer content and policies

## Project Structure

\`\`\`
amrutham/
├── app/                      # Next.js app directory
│   ├── layout.tsx           # Root layout with Header, Footer
│   ├── page.tsx             # Homepage
│   ├── shop/                # Shop page with filters
│   ├── product/[slug]/      # Product detail pages
│   ├── studio/[[...tool]]/  # Sanity Studio
│   ├── sitemap.ts           # SEO sitemap
│   └── robots.ts            # SEO robots.txt
├── components/              # React components
│   ├── layout/              # Header, Footer, CartSidebar
│   ├── home/                # Homepage sections
│   ├── shop/                # Shop page components
│   ├── product/             # Product page components
│   └── ui/                  # Reusable UI components
├── lib/                     # Utilities and configurations
│   ├── sanity/              # Sanity client and queries
│   ├── store/               # Zustand cart store
│   ├── whatsapp.ts          # WhatsApp integration
│   └── utils.ts             # Utility functions
├── sanity/                  # Sanity configuration
│   └── schemas/             # Content schemas
└── public/                  # Static assets
\`\`\`

## Customization

### Colors

Edit \`app/globals.css\` to customize the color palette:

\`\`\`css
:root {
  --background: #faf8f5;
  --primary: #c8864f;
  --secondary: #7a8450;
  /* ... more colors */
}
\`\`\`

### Fonts

The site uses:
- **Playfair Display** for headings
- **Inter** for body text

You can change these in \`app/globals.css\`.

### Domain

Before deploying, update these files with your actual domain:
- \`app/sitemap.ts\`
- \`app/robots.ts\`
- Sanity CORS settings

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Environment Variables for Production

Add these in your hosting platform:

\`\`\`
NEXT_PUBLIC_SANITY_PROJECT_ID=u2stmop5
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-01-01
NEXT_PUBLIC_WHATSAPP_NUMBER=your_number_here
\`\`\`

## SEO Optimization

The site includes:
- ✅ Dynamic meta tags for all pages
- ✅ Open Graph tags for social sharing
- ✅ JSON-LD structured data for products
- ✅ Automatic sitemap generation
- ✅ Robots.txt configuration
- ✅ SEO-friendly URLs
- ✅ Alt tags for all images
- ✅ Semantic HTML structure

## Features to Implement

- [ ] User authentication
- [ ] Order history
- [ ] Product reviews
- [ ] Email notifications
- [ ] Payment gateway integration
- [ ] Admin dashboard

## Support

For any issues or questions:
- Check Sanity documentation: https://www.sanity.io/docs
- Next.js documentation: https://nextjs.org/docs

## License

This project is private and proprietary.
