import { createClient } from '@sanity/client'

const client = createClient({
  projectId: 'u2stmop5',
  dataset: 'production',
  useCdn: false,
  token: process.env.SANITY_API_TOKEN || '',
  apiVersion: '2024-01-01',
})

// Demo data
const categories = [
  { name: 'Pickles', slug: 'pickles' },
  { name: 'Powders', slug: 'powders' },
  { name: 'Honey', slug: 'honey' },
  { name: 'Ghee', slug: 'ghee' },
  { name: 'Instant Mixes', slug: 'instant-mixes' },
]

const flavorProfiles = [
  { name: 'Spicy', slug: 'spicy', color: '#ff4444' },
  { name: 'Sour', slug: 'sour', color: '#ffaa00' },
  { name: 'Sweet', slug: 'sweet', color: '#ff99cc' },
  { name: 'Tangy', slug: 'tangy', color: '#ff9933' },
  { name: 'Mild', slug: 'mild', color: '#88cc88' },
  { name: 'Aromatic', slug: 'aromatic', color: '#9966ff' },
]

const products = [
  {
    name: 'Mango Pickle',
    slug: 'mango-pickle',
    description: 'Traditional spicy mango pickle made with raw mangoes, mustard oil, and aromatic spices. A perfect accompaniment to rice and rotis.',
    price: 299,
    category: 'Pickles',
    flavorProfiles: ['Spicy', 'Tangy'],
    ingredients: ['Raw Mangoes', 'Mustard Oil', 'Red Chili Powder', 'Fenugreek Seeds', 'Turmeric', 'Salt'],
    shelfLife: '12 months',
    healthBenefits: ['Rich in Vitamin C', 'Aids digestion', 'Boosts immunity'],
    madeBy: 'Grandmother Lakshmi',
    weight: '500g',
    inStock: true,
    isFeatured: true,
  },
  {
    name: 'Lemon Pickle',
    slug: 'lemon-pickle',
    description: 'Tangy and spicy lemon pickle prepared with fresh lemons and traditional spices. Perfect with curd rice.',
    price: 249,
    category: 'Pickles',
    flavorProfiles: ['Sour', 'Spicy'],
    ingredients: ['Lemons', 'Salt', 'Red Chili Powder', 'Turmeric', 'Asafoetida', 'Mustard Seeds'],
    shelfLife: '18 months',
    healthBenefits: ['High in Vitamin C', 'Aids digestion', 'Detoxifies body'],
    madeBy: 'Grandmother Savitri',
    weight: '500g',
    inStock: true,
    isFeatured: true,
  },
  {
    name: 'Gongura Pickle',
    slug: 'gongura-pickle',
    description: 'Authentic Andhra-style gongura (sorrel leaves) pickle with a perfect balance of sourness and spice.',
    price: 349,
    category: 'Pickles',
    flavorProfiles: ['Sour', 'Spicy'],
    ingredients: ['Gongura Leaves', 'Sesame Oil', 'Red Chilies', 'Garlic', 'Salt', 'Fenugreek'],
    shelfLife: '6 months',
    healthBenefits: ['Rich in Iron', 'Lowers cholesterol', 'Aids digestion'],
    madeBy: 'Grandmother Lakshmi',
    weight: '500g',
    inStock: true,
    isFeatured: false,
  },
  {
    name: 'Sambar Powder',
    slug: 'sambar-powder',
    description: 'Aromatic sambar powder made with roasted lentils and spices. Essential for authentic South Indian sambar.',
    price: 199,
    category: 'Powders',
    flavorProfiles: ['Aromatic', 'Mild'],
    ingredients: ['Toor Dal', 'Coriander Seeds', 'Red Chilies', 'Fenugreek', 'Cumin', 'Black Pepper', 'Curry Leaves'],
    shelfLife: '6 months',
    healthBenefits: ['Rich in protein', 'Aids digestion', 'Anti-inflammatory'],
    madeBy: 'Grandmother Savitri',
    weight: '250g',
    inStock: true,
    isFeatured: true,
  },
  {
    name: 'Rasam Powder',
    slug: 'rasam-powder',
    description: 'Traditional rasam powder with black pepper, cumin, and aromatic spices for the perfect tangy rasam.',
    price: 179,
    category: 'Powders',
    flavorProfiles: ['Spicy', 'Aromatic'],
    ingredients: ['Black Pepper', 'Cumin', 'Coriander Seeds', 'Red Chilies', 'Toor Dal', 'Curry Leaves'],
    shelfLife: '6 months',
    healthBenefits: ['Aids digestion', 'Boosts immunity', 'Anti-inflammatory'],
    madeBy: 'Grandmother Lakshmi',
    weight: '200g',
    inStock: true,
    isFeatured: false,
  },
  {
    name: 'Garam Masala',
    slug: 'garam-masala',
    description: 'Premium garam masala blend with whole spices roasted to perfection. Adds warmth to any dish.',
    price: 229,
    category: 'Powders',
    flavorProfiles: ['Aromatic', 'Mild'],
    ingredients: ['Cinnamon', 'Cardamom', 'Cloves', 'Black Pepper', 'Cumin', 'Coriander', 'Bay Leaves'],
    shelfLife: '8 months',
    healthBenefits: ['Improves digestion', 'Anti-inflammatory', 'Rich in antioxidants'],
    madeBy: 'Grandmother Savitri',
    weight: '200g',
    inStock: true,
    isFeatured: true,
  },
  {
    name: 'Pure Forest Honey',
    slug: 'forest-honey',
    description: 'Raw, unprocessed forest honey collected from natural beehives. Rich, dark, and full of nutrients.',
    price: 499,
    category: 'Honey',
    flavorProfiles: ['Sweet', 'Aromatic'],
    ingredients: ['100% Pure Forest Honey'],
    shelfLife: '24 months',
    healthBenefits: ['Natural energy booster', 'Rich in antioxidants', 'Soothes throat', 'Boosts immunity'],
    madeBy: 'Village Beekeepers',
    weight: '500g',
    inStock: true,
    isFeatured: true,
  },
  {
    name: 'Eucalyptus Honey',
    slug: 'eucalyptus-honey',
    description: 'Light, aromatic eucalyptus honey with a distinctive flavor. Perfect for tea and wellness drinks.',
    price: 449,
    category: 'Honey',
    flavorProfiles: ['Sweet', 'Aromatic'],
    ingredients: ['100% Pure Eucalyptus Honey'],
    shelfLife: '24 months',
    healthBenefits: ['Helps respiratory issues', 'Antimicrobial properties', 'Soothes cough'],
    madeBy: 'Village Beekeepers',
    weight: '500g',
    inStock: true,
    isFeatured: false,
  },
  {
    name: 'Desi Cow Ghee',
    slug: 'desi-cow-ghee',
    description: 'Pure A2 ghee made from desi cow milk using traditional bilona method. Golden, aromatic, and nutritious.',
    price: 799,
    category: 'Ghee',
    flavorProfiles: ['Aromatic', 'Mild'],
    ingredients: ['100% Pure Desi Cow Milk'],
    shelfLife: '12 months',
    healthBenefits: ['Rich in omega-3', 'Aids digestion', 'Boosts immunity', 'Good for brain health'],
    madeBy: 'Grandmother Lakshmi',
    weight: '500g',
    inStock: true,
    isFeatured: true,
  },
  {
    name: 'Buffalo Ghee',
    slug: 'buffalo-ghee',
    description: 'Rich and creamy buffalo ghee with high fat content. Perfect for traditional sweets and cooking.',
    price: 699,
    category: 'Ghee',
    flavorProfiles: ['Aromatic', 'Mild'],
    ingredients: ['100% Pure Buffalo Milk'],
    shelfLife: '12 months',
    healthBenefits: ['Rich in calcium', 'High energy', 'Good for bone health'],
    madeBy: 'Grandmother Savitri',
    weight: '500g',
    inStock: true,
    isFeatured: false,
  },
  {
    name: 'Idli Dosa Batter Mix',
    slug: 'idli-dosa-batter-mix',
    description: 'Ready-to-use instant mix for soft idlis and crispy dosas. Just add water and ferment overnight.',
    price: 149,
    category: 'Instant Mixes',
    flavorProfiles: ['Mild'],
    ingredients: ['Rice', 'Urad Dal', 'Fenugreek Seeds', 'Salt'],
    shelfLife: '3 months',
    healthBenefits: ['High in protein', 'Easy to digest', 'Probiotic-rich when fermented'],
    madeBy: 'Grandmother Lakshmi',
    weight: '1kg',
    inStock: true,
    isFeatured: true,
  },
  {
    name: 'Pesarattu Mix',
    slug: 'pesarattu-mix',
    description: 'Instant green gram dosa mix. Perfect for a healthy, protein-rich breakfast in minutes.',
    price: 129,
    category: 'Instant Mixes',
    flavorProfiles: ['Mild'],
    ingredients: ['Green Gram', 'Ginger', 'Green Chilies', 'Cumin', 'Salt'],
    shelfLife: '3 months',
    healthBenefits: ['High protein', 'Rich in fiber', 'Low glycemic index'],
    madeBy: 'Grandmother Savitri',
    weight: '500g',
    inStock: true,
    isFeatured: false,
  },
]

const homepageContent = {
  _type: 'homepage',
  heroTitle: 'Taste of Grandmother\'s Kitchen',
  heroSubtitle: 'Handcrafted with love in our village. Premium pickles, traditional powders, pure honey, and desi ghee made using time-honored recipes passed down through generations.',
  storyTitle: 'Our Story',
  storyContent: 'For three generations, our village has been crafting authentic homemade products using traditional methods and the finest natural ingredients. Every jar of pickle, every gram of powder, and every drop of ghee carries the love and expertise of our grandmothers who have perfected these recipes over decades.\n\nOur products are made in small batches to ensure the highest quality. We use no artificial preservatives, no chemicals, only pure ingredients sourced from local farmers and our own organic farms. When you taste our products, you taste the authenticity of village life and the warmth of home-cooked food.',
  makingProcessTitle: 'How We Make Our Products',
  trendingProductsTitle: 'Trending Products',
}

const settings = {
  _type: 'settings',
  siteName: 'Amrutham',
  whatsappNumber: '+919876543210',
  socialLinks: {
    facebook: 'https://facebook.com/amrutham',
    instagram: 'https://instagram.com/amrutham',
    twitter: 'https://twitter.com/amrutham',
  },
}

async function seedData() {
  try {
    console.log('🌱 Starting to seed data...\n')

    // Create categories
    console.log('Creating categories...')
    const categoryDocs = await Promise.all(
      categories.map((cat) =>
        client.create({
          _type: 'category',
          name: cat.name,
          slug: { current: cat.slug },
        })
      )
    )
    console.log(`✅ Created ${categoryDocs.length} categories\n`)

    // Create flavor profiles
    console.log('Creating flavor profiles...')
    const flavorDocs = await Promise.all(
      flavorProfiles.map((flavor) =>
        client.create({
          _type: 'flavorProfile',
          name: flavor.name,
          slug: { current: flavor.slug },
          color: flavor.color,
        })
      )
    )
    console.log(`✅ Created ${flavorDocs.length} flavor profiles\n`)

    // Create products
    console.log('Creating products...')
    for (const product of products) {
      // Find category reference
      const categoryDoc = categoryDocs.find((c) => c.name === product.category)
      
      // Find flavor profile references
      const flavorRefs = product.flavorProfiles
        .map((fp) => {
          const flavor = flavorDocs.find((f) => f.name === fp)
          return flavor ? { _type: 'reference', _ref: flavor._id } : null
        })
        .filter(Boolean)

      await client.create({
        _type: 'product',
        name: product.name,
        slug: { current: product.slug },
        description: product.description,
        price: product.price,
        category: categoryDoc
          ? { _type: 'reference', _ref: categoryDoc._id }
          : undefined,
        flavorProfiles: flavorRefs,
        ingredients: product.ingredients,
        shelfLife: product.shelfLife,
        healthBenefits: product.healthBenefits,
        madeBy: product.madeBy,
        weight: product.weight,
        inStock: product.inStock,
        isFeatured: product.isFeatured,
        // Note: Images will need to be uploaded separately through Sanity Studio
      })
      
      console.log(`  ✓ Created: ${product.name}`)
    }
    console.log(`✅ Created ${products.length} products\n`)

    // Create homepage content
    console.log('Creating homepage content...')
    await client.create({
      _id: 'homepage',
      ...homepageContent,
    })
    console.log('✅ Created homepage content\n')

    // Create settings
    console.log('Creating settings...')
    await client.create({
      _id: 'settings',
      ...settings,
    })
    console.log('✅ Created settings\n')

    console.log('🎉 Seeding completed successfully!')
    console.log('\n📝 Next steps:')
    console.log('1. Visit http://localhost:3000/studio')
    console.log('2. Upload product images for each product')
    console.log('3. Add hero and story images to the homepage')
    console.log('4. Update the WhatsApp number in settings')
  } catch (error) {
    console.error('❌ Error seeding data:', error)
    throw error
  }
}

seedData()


