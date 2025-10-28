# Seeding Demo Products - Quick Start Guide

Follow these steps to populate your Sanity CMS with demo products for testing.

## Step 1: Install Dependencies

Make sure you have all dependencies installed:

```bash
pnpm install
```

## Step 2: Get Your Sanity API Token

1. Visit [Sanity Personal Tokens](https://www.sanity.io/manage/personal/tokens)
2. Click **"Add API token"**
3. Give it a name like "Amrutham Seed Token"
4. Set permissions to **"Editor"**
5. Click **"Create"**
6. Copy the token (you won't be able to see it again!)

## Step 3: Add Token to Environment Variables

Create or update your `.env.local` file in the project root:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=u2stmop5
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-01-01
NEXT_PUBLIC_WHATSAPP_NUMBER=919876543210

# Add this line with your token
SANITY_API_TOKEN=your_actual_token_here
```

Replace `your_actual_token_here` with the token you copied.

## Step 4: Run the Seed Script

```bash
pnpm seed
```

You should see output like:

```
🌱 Starting to seed data...

Creating categories...
✅ Created 5 categories

Creating flavor profiles...
✅ Created 6 flavor profiles

Creating products...
  ✓ Created: Mango Pickle
  ✓ Created: Lemon Pickle
  ✓ Created: Gongura Pickle
  ... (and 9 more)
✅ Created 12 products

Creating homepage content...
✅ Created homepage content

Creating settings...
✅ Created settings

🎉 Seeding completed successfully!
```

## Step 5: Upload Product Images

1. Start the dev server: `pnpm dev`
2. Navigate to [http://localhost:3000/studio](http://localhost:3000/studio)
3. Go to "Products" in the sidebar
4. Click on each product
5. Upload images for each product
6. Click "Publish"

## What Was Created?

### Categories (5)
- Pickles
- Powders
- Honey
- Ghee
- Instant Mixes

### Flavor Profiles (6)
- Spicy
- Sour
- Sweet
- Tangy
- Mild
- Aromatic

### Products (12)

**Pickles:**
- Mango Pickle - ₹299 (Spicy, Tangy)
- Lemon Pickle - ₹249 (Sour, Spicy)
- Gongura Pickle - ₹349 (Sour, Spicy)

**Powders:**
- Sambar Powder - ₹199 (Aromatic, Mild)
- Rasam Powder - ₹179 (Spicy, Aromatic)
- Garam Masala - ₹229 (Aromatic, Mild)

**Honey:**
- Pure Forest Honey - ₹499 (Sweet, Aromatic)
- Eucalyptus Honey - ₹449 (Sweet, Aromatic)

**Ghee:**
- Desi Cow Ghee - ₹799 (Aromatic, Mild)
- Buffalo Ghee - ₹699 (Aromatic, Mild)

**Instant Mixes:**
- Idli Dosa Batter Mix - ₹149 (Mild)
- Pesarattu Mix - ₹129 (Mild)

### Other Content
- Homepage content (hero, story sections)
- Site settings (name, WhatsApp, social links)

## Troubleshooting

### "Error: Token not provided"
Make sure you added `SANITY_API_TOKEN` to your `.env.local` file.

### "Error: Insufficient permissions"
Your token needs "Editor" permissions. Create a new token with the correct permissions.

### "Error: Document already exists"
If you've run the seed script before, you'll need to delete the existing documents in Sanity Studio first, or the script will fail on duplicate IDs.

To reset:
1. Go to Sanity Studio
2. Delete all products, categories, flavor profiles, homepage, and settings
3. Run `pnpm seed` again

## Next Steps

1. ✅ View your seeded products: [http://localhost:3000/shop](http://localhost:3000/shop)
2. ✅ Test the cart and WhatsApp order flow
3. ✅ Upload product images in Sanity Studio
4. ✅ Customize the content to match your actual products
5. ✅ Update the WhatsApp number in Settings

## Need Help?

- [Sanity Documentation](https://www.sanity.io/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- Check the main README.md for more information


