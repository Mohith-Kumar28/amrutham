# 🚀 Complete Setup Guide - Get Your Products Showing!

Your Amrutham website is ready, but you need to add products. Follow these **3 simple steps**:

---

## ✅ Step 1: Get Your Sanity API Token (2 minutes)

1. **Open this link**: https://www.sanity.io/manage/personal/tokens

2. **Sign in** with the same account you used to create the Sanity project

3. **Click "Add API token"**

4. **Fill in the form**:
   - Name: `Amrutham Seed Token`
   - Permissions: Select **"Editor"**
   - Click **"Create"**

5. **IMPORTANT**: Copy the token immediately (you can't see it again!)
   - It looks like: `skAbcDef123...`

---

## ✅ Step 2: Add Token to Your Project

Open your `.env.local` file (it's in the project root) and update it:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=u2stmop5
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-01-01
NEXT_PUBLIC_WHATSAPP_NUMBER=919876543210

# Paste your token here (remove the # at the start)
SANITY_API_TOKEN=skAbcDef123YourActualTokenHere
```

**Or use this quick command** (replace `YOUR_TOKEN` with your actual token):

```bash
echo 'SANITY_API_TOKEN=YOUR_TOKEN' >> .env.local
```

---

## ✅ Step 3: Seed Demo Products

Run this command in your terminal:

```bash
pnpm seed
```

You should see:

```
🌱 Starting to seed data...

Creating categories...
✅ Created 5 categories

Creating flavor profiles...
✅ Created 6 flavor profiles

Creating products...
  ✓ Created: Mango Pickle
  ✓ Created: Lemon Pickle
  ... (10 more products)
✅ Created 12 products

🎉 Seeding completed successfully!
```

---

## 🎨 Step 4: Add Product Images (Optional but Recommended)

1. **Start your dev server**:
   ```bash
   pnpm dev
   ```

2. **Open Sanity Studio**: http://localhost:3000/studio

3. **Go to "Products"** in the left sidebar

4. **Click on each product** and upload images

5. **Click "Publish"** to save

---

## 🎉 Done! View Your Products

- **Shop page**: http://localhost:3000/shop
- **Homepage**: http://localhost:3000
- **Sanity Studio**: http://localhost:3000/studio

---

## 🐛 Troubleshooting

### "No products showing"
✅ Check:
1. Did you run `pnpm seed`?
2. Is your token added to `.env.local`?
3. Did you restart the dev server after adding the token?

### "Token not provided" error
✅ Check:
1. Open `.env.local` and verify `SANITY_API_TOKEN` line is uncommented (no `#`)
2. Make sure there are no spaces around the `=` sign
3. Restart your terminal

### "Unauthorized" error
✅ Check:
1. Your token has "Editor" permissions (not "Viewer")
2. You're signed into the correct Sanity account
3. The token is copied correctly (no extra spaces)

### Still having issues?
1. Delete `.env.local` and create it again
2. Create a new API token
3. Try running `pnpm verify-sanity` to test connection

---

## 📦 What Products Will Be Created?

### Pickles (3 products)
- 🥭 Mango Pickle - ₹299
- 🍋 Lemon Pickle - ₹249
- 🌿 Gongura Pickle - ₹349

### Powders (3 products)
- 🌶️ Sambar Powder - ₹199
- 🫚 Rasam Powder - ₹179
- ✨ Garam Masala - ₹229

### Honey (2 products)
- 🍯 Pure Forest Honey - ₹499
- 🌲 Eucalyptus Honey - ₹449

### Ghee (2 products)
- 🐄 Desi Cow Ghee - ₹799
- 🐃 Buffalo Ghee - ₹699

### Instant Mixes (2 products)
- 🥞 Idli Dosa Batter Mix - ₹149
- 🫘 Pesarattu Mix - ₹129

All products include:
- ✅ Detailed descriptions
- ✅ Ingredients list
- ✅ Health benefits
- ✅ Shelf life
- ✅ Flavor profiles
- ✅ Maker information

---

## 🎯 Quick Command Reference

```bash
# Verify Sanity connection
pnpm verify-sanity

# Seed demo products
pnpm seed

# Start dev server
pnpm dev

# View website
open http://localhost:3000

# Open Sanity Studio
open http://localhost:3000/studio
```

---

Need help? Check `SEED_INSTRUCTIONS.md` for more details!


