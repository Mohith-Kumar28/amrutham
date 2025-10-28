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
    console.log('🚀 Starting data import to Sanity...\n')

    // Read the NDJSON file
    const filePath = path.join(__dirname, 'seed-data.ndjson')
    const fileContent = fs.readFileSync(filePath, 'utf-8')
    const lines = fileContent.trim().split('\n')
    const documents = lines.map(line => JSON.parse(line))

    console.log(`📦 Found ${documents.length} documents to import\n`)

    // Create a transaction
    let transaction = client.transaction()
    let count = 0

    for (const doc of documents) {
      transaction = transaction.createOrReplace(doc)
      count++
      
      // Commit in batches of 10 to avoid timeout
      if (count % 10 === 0) {
        console.log(`⏳ Committing batch of ${count} documents...`)
        await transaction.commit()
        transaction = client.transaction()
        await new Promise(resolve => setTimeout(resolve, 500)) // Small delay between batches
      }
    }

    // Commit remaining documents
    if (count % 10 !== 0) {
      console.log(`⏳ Committing final batch...`)
      await transaction.commit()
    }

    console.log(`\n✅ Successfully imported ${documents.length} documents!`)
    console.log('\n📊 Summary:')
    
    const summary = documents.reduce((acc: any, doc) => {
      acc[doc._type] = (acc[doc._type] || 0) + 1
      return acc
    }, {})
    
    Object.entries(summary).forEach(([type, count]) => {
      console.log(`   - ${type}: ${count}`)
    })

    console.log('\n🎉 All done! Check your products at: http://localhost:3000/shop')
    console.log('🎨 Manage content at: http://localhost:3000/studio\n')
    
  } catch (error: any) {
    console.error('\n❌ Import failed:', error.message)
    
    if (error.message.includes('Insufficient permissions')) {
      console.log('\n💡 Solution: Make sure your token has "Editor" permissions')
      console.log('   Visit: https://www.sanity.io/manage/personal/tokens')
    }
    
    process.exit(1)
  }
}

importData()


