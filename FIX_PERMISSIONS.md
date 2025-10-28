# 🔧 Fix Sanity Dataset Permissions

## ⚠️ The Problem

Your API token has **Editor** permissions at the PROJECT level, but the **DATASET** (production) has restricted access that prevents creating new documents.

---

## ✅ SOLUTION: Enable Dataset Write Access

### Step 1: Open Dataset Settings

Visit: **https://www.sanity.io/manage/project/u2stmop5/api**

### Step 2: Navigate to Datasets

1. Click on the **"Datasets"** tab
2. Click on **"production"** dataset

### Step 3: Update Access Control

Look for **"Access control"** or **"Dataset access"** settings and set it to:

**Option A (Recommended for Development):**
- ✅ **Public read**
- ✅ **Authenticated editors can create, update, and delete**

**Option B (For Testing Only):**
- ✅ **Public** - Anyone can read and write
- ⚠️ Remember to change this back after testing!

### Step 4: Save and Retry

After updating the settings:

```bash
pnpm push-individual
```

---

## 🎨 ALTERNATIVE: Use Sanity Studio (Always Works!)

This method bypasses all API restrictions because you're logged in directly:

### Quick Start:

1. **Start dev server:**
   ```bash
   pnpm dev
   ```

2. **Open Studio:**
   http://localhost:3000/studio

3. **Sign in** with your Sanity account

4. **Add products** using the nice UI!

---

## 📋 Pre-made Products for Copy-Paste

I've created `sanity/seed-data.ndjson` with **30 ready-to-go products**:

### Categories (7):
- Pickles
- Spice Powders
- Pure Honey
- Desi Ghee
- Instant Mixes
- Chutneys
- Cold Pressed Oils

### Products (30):
- **6 Pickles**: Mango, Lemon, Gongura, Garlic, Tomato, Mixed Veg
- **6 Powders**: Sambar, Rasam, Garam Masala, Biryani, Chaat, Coriander
- **4 Honey**: Forest, Eucalyptus, Neem, Wildflower
- **3 Ghee**: Desi Cow, Buffalo, A2 Desi
- **4 Instant Mixes**: Idli Dosa, Pesarattu, Adai, Rava Dosa
- **3 Chutneys**: Coconut, Peanut, Tomato
- **4 Oils**: Sesame, Coconut, Groundnut, Mustard

Plus homepage content and settings!

---

## 🚀 Next Steps

**Choose your path:**

### Path 1: Fix Permissions (5 minutes)
Follow Steps 1-4 above, then run `pnpm push-individual`

### Path 2: Use Studio UI (10 minutes)
Start with 3-5 products manually via Studio for immediate testing

### Path 3: Contact Support
If you can't change dataset settings, contact Sanity support or your project admin

---

## 💡 Why This Happens

Sanity has **two-level permissions**:
1. **Project Level**: Your token is an "Editor" ✅
2. **Dataset Level**: Production dataset has restricted access ❌

Even project editors need explicit dataset-level permissions to create documents programmatically.

---

## ✨ Once Fixed

After fixing permissions, you'll have:
- ✅ 7 product categories
- ✅ 6 flavor profiles  
- ✅ 30 complete products with images, descriptions, health benefits
- ✅ Homepage content
- ✅ Site settings

All ready to go! 🎉

