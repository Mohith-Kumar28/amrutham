import { createClient } from '@sanity/client'
import * as fs from 'fs'
import * as path from 'path'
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

async function importData() {
  try {
    console.log('🚀 Starting individual document import to Sanity...\n')

    // Read the NDJSON file
    const filePath = path.join(__dirname, 'seed-data.ndjson')
    const fileContent = fs.readFileSync(filePath, 'utf-8')
    const lines = fileContent.trim().split('\n')
    const documents = lines.map(line => JSON.parse(line))

    console.log(`📦 Found ${documents.length} documents to import\n`)

    let successCount = 0
    let failCount = 0

    for (let i = 0; i < documents.length; i++) {
      const doc = documents[i]
      try {
        await client.createOrReplace(doc)
        successCount++
        process.stdout.write(`\r✅ Imported ${successCount}/${documents.length} documents`)
        await new Promise(resolve => setTimeout(resolve, 200)) // Small delay
      } catch (error: any) {
        failCount++
        console.log(`\n❌ Failed to import ${doc._type} (${doc._id}): ${error.message}`)
      }
    }

    console.log(`\n\n📊 Import Summary:`)
    console.log(`   ✅ Success: ${successCount}`)
    console.log(`   ❌ Failed: ${failCount}`)
    
    const summary = documents.reduce((acc: any, doc) => {
      acc[doc._type] = (acc[doc._type] || 0) + 1
      return acc
    }, {})
    
    console.log(`\n📋 By Type:`)
    Object.entries(summary).forEach(([type, count]) => {
      console.log(`   - ${type}: ${count}`)
    })

    if (successCount > 0) {
      console.log('\n🎉 Import completed!')
      console.log('🛍️  View products: http://localhost:3000/shop')
      console.log('🎨 Manage content: http://localhost:3000/studio\n')
    }
    
  } catch (error: any) {
    console.error('\n❌ Import failed:', error.message)
    
    if (error.message.includes('Insufficient permissions')) {
      console.log('\n╔═══════════════════════════════════════════════════════════╗')
      console.log('║  PERMISSION ISSUE - Dataset Level                        ║')
      console.log('╚═══════════════════════════════════════════════════════════╝\n')
      console.log('Your API token might have Editor permissions at the PROJECT')
      console.log('level, but the DATASET might have restricted access.\n')
      console.log('📝 SOLUTION:\n')
      console.log('1. Visit: https://www.sanity.io/manage/project/u2stmop5/api')
      console.log('2. Click on "Datasets" tab')
      console.log('3. Click on "production" dataset')
      console.log('4. Under "Access Control", make sure it\'s set to:')
      console.log('   "Editors can create, update, and delete"')
      console.log('5. Or make the dataset "Public" (for testing only)\n')
      console.log('Alternative: Use Sanity Studio UI to add products manually')
      console.log('   Start server: pnpm dev')
      console.log('   Open: http://localhost:3000/studio\n')
    }
    
    process.exit(1)
  }
}

importData()


