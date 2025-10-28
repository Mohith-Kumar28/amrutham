# 🚀 Quick Start - Get Products on Your Site!

## 📍 Current Status

✅ **Website is built and ready!**
- Homepage with hero section, story, and making process
- Shop page with filters and search
- Product detail pages
- Cart functionality with WhatsApp ordering
- SEO optimized (sitemap, robots.txt, metadata)
- Beautiful, responsive design with earthy colors

❌ **Missing: Product data in Sanity**

---

## ⚡ Fastest Way to Add Products (5 minutes)

### Step 1: Start Your Server
```bash
pnpm dev
```

### Step 2: Open Sanity Studio
Go to: **http://localhost:3000/studio**

Sign in with your Sanity account.

### Step 3: Add Your First Category
1. Click **"Category"** in sidebar
2. Click **"+ Create"** button
3. Fill in:
   - Name: `Pickles`
   - Slug: `pickles` (auto-generated)
4. Click **"Publish"**

### Step 4: Add a Flavor Profile
1. Click **"Flavor Profile"** in sidebar
2. Click **"+ Create"**
3. Fill in:
   - Name: `Spicy`
   - Slug: `spicy`
4. Click **"Publish"**

### Step 5: Add Your First Product
1. Click **"Product"** in sidebar
2. Click **"+ Create"**
3. Fill in the form:

**Basic Info:**
- Name: `Traditional Mango Pickle`
- Slug: `mango-pickle` (auto-generated)
- Description: `Authentic raw mango pickle made with grandmother's recipe...`
- Price: `299`

**Category & Flavors:**
- Category: Select "Pickles"
- Flavor Profiles: Select "Spicy"

**Details:**
- Ingredients: Add items like "Raw Mangoes", "Mustard Oil", "Red Chili Powder"
- Shelf Life: `12 months`
- Health Benefits: Add items like "Rich in Vitamin C", "Aids digestion"
- Made By: `Grandma Lakshmi`

**Optional:**
- Toggle "Trending" ON for featured products
- Add pairing items later after creating more products

4. Click **"Publish"**

### Step 6: View Your Product!
Go to: **http://localhost:3000/shop**

You should see your first product! 🎉

---

## 📦 Pre-made Product Templates

I've prepared **30 complete product templates** in `sanity/seed-data.ndjson`. To use them:

### Option A: Fix Permissions & Import (Best)
1. Follow `FIX_PERMISSIONS.md` guide
2. Run `pnpm push-individual`
3. Get all 30 products instantly!

### Option B: Manual Entry (Good for learning)
Use the templates as reference and add products via Studio UI.

---

## 🎯 Minimum Viable Setup (3 Products)

To test everything quickly, add just these 3:

### Product 1: Mango Pickle
- **Category**: Pickles
- **Price**: 299
- **Flavors**: Spicy, Tangy

### Product 2: Sambar Powder
- **Category**: Powders
- **Price**: 179
- **Flavors**: Aromatic, Mild

### Product 3: Forest Honey
- **Category**: Honey
- **Price**: 449
- **Flavors**: Sweet, Aromatic

---

## 🎨 Add Homepage Content (Optional)

1. Click **"Homepage"** in Studio sidebar
2. Click **"+ Create"** (or edit existing)
3. Fill in:
   - Hero Title: `Taste of Tradition, Made with Love`
   - Hero Subtitle: `Authentic homemade products from our village...`
   - Story Title: `Our Story`
   - Story Content: Write your brand story
   - Trending Products Title: `Customer Favorites`

---

## ⚙️ Add Site Settings (Optional)

1. Click **"Settings"** in Studio sidebar
2. Fill in:
   - Site Name: `Amrutham - Authentic Village Products`
   - WhatsApp Number: `919876543210` (your actual number)
   - Social Links: Add your social media URLs

---

## 🔄 What Happens After Adding Products?

Your website will automatically:
- ✅ Show products on the shop page
- ✅ Display them in search results
- ✅ Enable filtering by category and flavor
- ✅ Generate product detail pages
- ✅ Allow adding to cart
- ✅ Enable WhatsApp ordering

---

## 💡 Pro Tips

1. **Images**: You can add product images via Studio's image uploader
2. **Trending Products**: Mark products as "Trending" to feature them on homepage
3. **Pairing Items**: After creating multiple products, link related products
4. **Bulk Operations**: Once permissions are fixed, use `pnpm push-individual` for bulk import

---

## 🆘 Need Help?

- **Permission issues?** → See `FIX_PERMISSIONS.md`
- **Product templates?** → See `sanity/seed-data.ndjson`
- **Manual setup guide?** → See `MANUAL_PRODUCT_SETUP.md`

---

## ✨ You're Almost There!

Just add 1-3 products via Studio and your e-commerce site will be live! 🎊

