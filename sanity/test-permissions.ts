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

async function testPermissions() {
  console.log('🔍 Testing Sanity Permissions...\n')
  
  // Check if token is loaded
  if (!process.env.SANITY_API_TOKEN) {
    console.log('❌ SANITY_API_TOKEN not found in environment variables!')
    console.log('   Make sure .env.local exists and is loaded.\n')
    return
  }
  
  console.log('✅ API Token found (length:', process.env.SANITY_API_TOKEN.length, 'chars)\n')
  
  // Test 1: Connection
  try {
    console.log('Test 1: Checking connection...')
    const datasets = await client.datasets.list()
    console.log('✅ Connection successful!')
    console.log('   Available datasets:', datasets.map(d => d.name).join(', '))
  } catch (error: any) {
    console.log('❌ Connection failed:', error.message)
    return
  }
  
  // Test 2: Read permissions
  try {
    console.log('\nTest 2: Checking read permissions...')
    const query = '*[_type == "product"][0...5]'
    const products = await client.fetch(query)
    console.log(`✅ Read successful! Found ${products.length} products`)
  } catch (error: any) {
    console.log('❌ Read failed:', error.message)
  }
  
  // Test 3: Write permissions (simple document)
  try {
    console.log('\nTest 3: Checking write permissions...')
    const testDoc = {
      _type: 'category',
      _id: 'test-category-delete-me',
      name: 'Test Category (DELETE ME)',
      slug: {
        _type: 'slug',
        current: 'test-category'
      }
    }
    
    await client.createOrReplace(testDoc)
    console.log('✅ Write successful! Created test document')
    
    // Clean up test document
    console.log('   Cleaning up test document...')
    await client.delete('test-category-delete-me')
    console.log('   ✅ Test document deleted')
    
  } catch (error: any) {
    console.log('❌ Write failed:', error.message)
    
    if (error.message.includes('Insufficient permissions')) {
      console.log('\n╔═══════════════════════════════════════════════════════════╗')
      console.log('║  PERMISSION ISSUE DETECTED                                ║')
      console.log('╚═══════════════════════════════════════════════════════════╝\n')
      console.log('Your token does not have CREATE permissions.\n')
      console.log('📝 SOLUTION:\n')
      console.log('1. Visit: https://www.sanity.io/manage/project/u2stmop5/api')
      console.log('2. Go to "Datasets" tab')
      console.log('3. Click on "production" dataset')
      console.log('4. Check "Dataset access" or "Access control" settings')
      console.log('5. Ensure authenticated users can CREATE documents\n')
      console.log('Alternative: Create a NEW token with explicit CREATE permissions')
      console.log('   At: https://www.sanity.io/manage/personal/tokens\n')
    }
    
    return
  }
  
  console.log('\n✨ All permission tests passed!')
  console.log('\n🎉 Your token has full read/write access!')
  console.log('    Ready to import products: pnpm push-individual\n')
}

testPermissions()

