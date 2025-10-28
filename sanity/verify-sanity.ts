import { createClient } from '@sanity/client'

const client = createClient({
  projectId: 'u2stmop5',
  dataset: 'production',
  useCdn: false,
  apiVersion: '2024-01-01',
})

async function verifyConnection() {
  try {
    console.log('🔍 Checking Sanity connection...\n')
    
    const datasets = await client.datasets.list()
    console.log('✅ Connected to Sanity successfully!')
    console.log(`📊 Available datasets:`, datasets.map(d => d.name).join(', '))
    
    // Check if production dataset exists
    const hasProd = datasets.some(d => d.name === 'production')
    if (hasProd) {
      console.log('✅ Production dataset found!')
    } else {
      console.log('⚠️  Production dataset not found. You may need to create it.')
    }
    
    console.log('\n✨ Your Sanity setup is correct!')
    console.log('\n📝 Next steps:')
    console.log('1. Get your API token from: https://www.sanity.io/manage/personal/tokens')
    console.log('2. Add it to .env.local: SANITY_API_TOKEN=your_token')
    console.log('3. Run: pnpm seed')
    
  } catch (error: any) {
    console.error('❌ Error connecting to Sanity:', error.message)
    console.log('\n💡 Troubleshooting:')
    console.log('1. Check your internet connection')
    console.log('2. Verify project ID is correct: u2stmop5')
    console.log('3. Make sure you have access to this Sanity project')
  }
}

verifyConnection()


