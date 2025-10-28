import { client } from '@/lib/sanity/client'
import { productsQuery, categoriesQuery, flavorProfilesQuery } from '@/lib/sanity/queries'
import ProductGrid from '@/components/shop/ProductGrid'
import FilterSidebar from '@/components/shop/FilterSidebar'
import SearchBar from '@/components/shop/SearchBar'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Shop All Products | Amrutham Village Products',
  description: 'Browse our complete collection of authentic village products - pickles, powders, honey, ghee, and instant mixes made with traditional recipes.',
}

export const revalidate = 60

async function getShopData() {
  try {
    const [products, categories, flavorProfiles] = await Promise.all([
      client.fetch(productsQuery),
      client.fetch(categoriesQuery),
      client.fetch(flavorProfilesQuery),
    ])

    return { products, categories, flavorProfiles }
  } catch (error) {
    console.error('Error fetching shop data:', error)
    return { products: [], categories: [], flavorProfiles: [] }
  }
}

export default async function ShopPage() {
  const { products, categories, flavorProfiles } = await getShopData()

  return (
    <div className="min-h-screen bg-muted/20">
      {/* Header */}
      <div className="bg-linear-to-br from-primary/10 to-secondary/10 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-display font-bold text-foreground mb-4">
            Shop All Products
          </h1>
          <p className="text-lg text-foreground/70">
            Explore our complete collection of authentic homemade products
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Bar */}
        <div className="mb-6">
          <SearchBar />
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="lg:w-64 shrink-0">
            <FilterSidebar categories={categories} flavorProfiles={flavorProfiles} />
          </aside>

          {/* Products Grid */}
          <main className="flex-1">
            <ProductGrid products={products} />
          </main>
        </div>
      </div>
    </div>
  )
}

