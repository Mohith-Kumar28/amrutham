# 📝 Manual Product Setup Guide

Since API token permissions are restricted at the dataset level, let's add products manually through Sanity Studio. This is actually easier and gives you full control!

---

## 🚀 Quick Start (5 Minutes to First Product)

### Step 1: Start Your Dev Server

```bash
pnpm dev
```

### Step 2: Open Sanity Studio

Open in your browser: **http://localhost:3000/studio**

You'll be prompted to sign in - use your Sanity account credentials.

---

## 📦 Adding Your First Product

### 1. Create Categories First

1. Click **"Category"** in the left sidebar
2. Click **"Create new Category"**
3. Add these categories one by one:

| Category Name | Slug |
|--------------|------|
| Pickles | `pickles` |
| Powders | `powders` |
| Honey | `honey` |
| Ghee | `ghee` |
| Instant Mixes | `instant-mixes` |

**For each category:**
- Name: Type the name (e.g., "Pickles")
- Slug: Click "Generate" (it will auto-create "pickles")
- Click **"Publish"**

---

### 2. Create Flavor Profiles

1. Click **"Flavor Profile"** in the left sidebar
2. Click **"Create new Flavor Profile"**
3. Add these flavor profiles:

| Name | Slug |
|------|------|
| Spicy | `spicy` |
| Sour | `sour` |
| Sweet | `sweet` |
| Tangy | `tangy` |
| Mild | `mild` |
| Aromatic | `aromatic` |

**For each flavor:**
- Name: Type the name
- Slug: Click "Generate"
- Click **"Publish"**

---

### 3. Create Your First Product (Mango Pickle)

1. Click **"Product"** in the left sidebar
2. Click **"Create new Product"**
3. Fill in the fields:

#### Basic Information
- **Name**: `Mango Pickle`
- **Slug**: Click "Generate" → `mango-pickle`
- **Description**: 
  ```
  Traditional spicy mango pickle made with raw mangoes, mustard oil, and aromatic spices. A perfect accompaniment to rice and rotis.
  ```
- **Price**: `299`

#### Images
- Click "Upload" and select a product image
- You can add multiple images (up to 9)
- **Note**: For now, you can skip images and add them later

#### Category & Flavors
- **Category**: Select "Pickles"
- **Flavor Profiles**: Select "Spicy" and "Tangy"

#### Details
- **Ingredients**: Click "Add item" for each:
  - Raw Mangoes
  - Mustard Oil
  - Red Chili Powder
  - Fenugreek Seeds
  - Turmeric
  - Salt

- **Shelf Life**: `12 months`
- **Health Benefits**: Click "Add item" for each:
  - Rich in Vitamin C
  - Aids digestion
  - Boosts immunity

- **Made By**: `Grandmother Lakshmi`
- **Weight**: `500g`
- **In Stock**: ✅ Toggle ON
- **Is Featured**: ✅ Toggle ON

4. Click **"Publish"**

---

## 🎉 Quick Product Templates

Copy these details to quickly add more products:

### Lemon Pickle
- Name: `Lemon Pickle`
- Price: `249`
- Category: Pickles
- Flavors: Sour, Spicy
- Description: `Tangy and spicy lemon pickle prepared with fresh lemons and traditional spices.`
- Ingredients: Lemons, Salt, Red Chili Powder, Turmeric, Asafoetida, Mustard Seeds
- Shelf Life: 18 months
- Made By: Grandmother Savitri

### Sambar Powder
- Name: `Sambar Powder`
- Price: `199`
- Category: Powders
- Flavors: Aromatic, Mild
- Description: `Aromatic sambar powder made with roasted lentils and spices.`
- Ingredients: Toor Dal, Coriander Seeds, Red Chilies, Fenugreek, Cumin
- Shelf Life: 6 months
- Made By: Grandmother Savitri

### Pure Forest Honey
- Name: `Pure Forest Honey`
- Price: `499`
- Category: Honey
- Flavors: Sweet, Aromatic
- Description: `Raw, unprocessed forest honey collected from natural beehives.`
- Ingredients: 100% Pure Forest Honey
- Shelf Life: 24 months
- Made By: Village Beekeepers

### Desi Cow Ghee
- Name: `Desi Cow Ghee`
- Price: `799`
- Category: Ghee
- Flavors: Aromatic, Mild
- Description: `Pure A2 ghee made from desi cow milk using traditional bilona method.`
- Ingredients: 100% Pure Desi Cow Milk
- Shelf Life: 12 months
- Made By: Grandmother Lakshmi

---

## 📸 Adding Product Images

### Option 1: Upload Your Own Images
1. Open a product in Sanity Studio
2. Click "Upload" under Images
3. Select image files from your computer
4. Click "Publish"

### Option 2: Use Placeholder Images (for testing)
1. Use free stock photo sites:
   - Unsplash.com (search for "Indian pickle", "honey", etc.)
   - Pexels.com
2. Download images
3. Upload to Sanity Studio

### Image Guidelines
- **Size**: 1000x1000px or larger
- **Format**: JPG or PNG
- **Minimum**: 1 image per product (recommended: 3-5)
- **First image**: Should have white or neutral background

---

## ✅ Homepage & Settings

### 1. Create Homepage Content

1. Click **"Homepage"** in the left sidebar
2. Click **"Create"** (there should only be one homepage document)
3. Fill in:

- **Hero Title**: `Taste of Grandmother's Kitchen`
- **Hero Subtitle**: `Handcrafted with love in our village. Premium pickles, traditional powders, pure honey, and desi ghee.`
- **Story Title**: `Our Story`
- **Story Content**: Write your brand story (200-300 words)

4. Click **"Publish"**

### 2. Create Settings

1. Click **"Settings"** in the left sidebar
2. Click **"Create"**
3. Fill in:

- **Site Name**: `Amrutham`
- **WhatsApp Number**: `+919876543210` (replace with your number)
- **Social Links**: Add your social media URLs

4. Click **"Publish"**

---

## 🎯 After Adding Products

### View Your Products

1. Shop page: **http://localhost:3000/shop**
2. Homepage: **http://localhost:3000**
3. Individual product: **http://localhost:3000/product/mango-pickle**

### Test the Cart

1. Click "Add to Cart" on any product
2. Cart sidebar opens on the right
3. Adjust quantities
4. Click "Order via WhatsApp"
5. WhatsApp opens with your order details!

---

## 💡 Pro Tips

### Bulk Adding Products
1. Add categories and flavors first (5 minutes)
2. Create products without images first (faster)
3. Go back and add images later
4. Start with 3-4 featured products

### SEO Optimization
- Use descriptive product names
- Write detailed descriptions (150+ words)
- Add all ingredients and benefits
- Use high-quality images

### Managing Inventory
- Toggle "In Stock" OFF when out of stock
- Featured products appear on homepage
- Regular audits through Sanity Studio

---

## 🐛 Troubleshooting

### Can't see Sanity Studio?
- Make sure dev server is running: `pnpm dev`
- Try: http://localhost:3000/studio
- Clear browser cache and reload

### Products not showing on website?
- Make sure you clicked "Publish" (not just "Save")
- Refresh the website page
- Check browser console for errors

### Images not uploading?
- Check file size (max 10MB)
- Use JPG or PNG format
- Try a different browser

---

## 📚 Full Product List to Add

Add these 12 products for a complete shop:

**Pickles (3)**
1. ✅ Mango Pickle - ₹299
2. ⬜ Lemon Pickle - ₹249
3. ⬜ Gongura Pickle - ₹349

**Powders (3)**
4. ⬜ Sambar Powder - ₹199
5. ⬜ Rasam Powder - ₹179
6. ⬜ Garam Masala - ₹229

**Honey (2)**
7. ⬜ Pure Forest Honey - ₹499
8. ⬜ Eucalyptus Honey - ₹449

**Ghee (2)**
9. ⬜ Desi Cow Ghee - ₹799
10. ⬜ Buffalo Ghee - ₹699

**Instant Mixes (2)**
11. ⬜ Idli Dosa Batter Mix - ₹149
12. ⬜ Pesarattu Mix - ₹129

Check off each one as you add it!

---

## 🎉 You're All Set!

Once you have 3-4 products with images, your shop is ready to go live! 🚀

Need help? Check the main README.md or Sanity documentation.


