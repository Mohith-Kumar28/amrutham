import { createClient } from '@sanity/client'
import { config } from 'dotenv'

// Load environment variables from .env.local
config({ path: '.env.local' })

const client = createClient({
  projectId: 'u2stmop5',
  dataset: 'production',
  useCdn: false,
  token: process.env.SANITY_API_TOKEN || '',
  apiVersion: '2024-01-01',
})

async function fixInStock() {
  try {
    console.log('🔧 Fixing inStock field for all products...\n')

    // Get all products
    const products = await client.fetch('*[_type == "product"]{ _id, name, inStock }')
    
    console.log(`📦 Found ${products.length} products\n`)

    let updatedCount = 0
    let alreadySetCount = 0

    for (const product of products) {
      if (product.inStock === undefined || product.inStock === null) {
        // Update product to set inStock = true
        await client
          .patch(product._id)
          .set({ inStock: true })
          .commit()
        
        updatedCount++
        console.log(`✅ Updated: ${product.name}`)
      } else {
        alreadySetCount++
        console.log(`ℹ️  Already set: ${product.name} (${product.inStock ? 'in stock' : 'out of stock'})`)
      }
    }

    console.log(`\n📊 Summary:`)
    console.log(`   ✅ Updated: ${updatedCount} products`)
    console.log(`   ℹ️  Already set: ${alreadySetCount} products`)
    console.log(`\n🎉 Done! All products are now in stock!`)
    console.log(`\n🛍️  Refresh your shop page to see all products!\n`)

  } catch (error: any) {
    console.error('\n❌ Error:', error.message)
    process.exit(1)
  }
}

fixInStock()

