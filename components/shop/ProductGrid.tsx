'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import ProductCard from './ProductCard'

interface Product {
  _id: string
  name: string
  slug: { current: string }
  description: string
  images: any[]
  price: number
  inStock: boolean
  category?: {
    _id: string
    name: string
    slug: { current: string }
  }
  flavorProfiles?: Array<{
    _id: string
    name: string
    slug: { current: string }
    color?: string
  }>
}

interface ProductGridProps {
  products: Product[]
}

export default function ProductGrid({ products: initialProducts }: ProductGridProps) {
  const searchParams = useSearchParams()
  const [filteredProducts, setFilteredProducts] = useState(initialProducts)

  useEffect(() => {
    let filtered = [...initialProducts]

    // Category filter
    const categoryFilter = searchParams.get('category')
    if (categoryFilter) {
      filtered = filtered.filter(
        (p) => p.category?.slug.current === categoryFilter
      )
    }

    // Flavor filter (can be multiple)
    const flavorFilter = searchParams.get('flavor')
    if (flavorFilter) {
      const flavors = flavorFilter.split(',')
      filtered = filtered.filter((p) =>
        p.flavorProfiles?.some((fp) => flavors.includes(fp.slug.current))
      )
    }

    // Benefits filter (search in product name, description, and category)
    const benefitsFilter = searchParams.get('benefits')
    if (benefitsFilter) {
      const benefits = benefitsFilter.split(',')
      filtered = filtered.filter((p) => {
        const searchText = `${p.name} ${p.description} ${p.category?.name || ''}`.toLowerCase()
        return benefits.some((benefit) => {
          // Map benefit keywords to search terms
          const benefitKeywords: Record<string, string[]> = {
            'digestive': ['digest', 'stomach', 'gut', 'fiber', 'probiotic'],
            'immunity': ['immunity', 'immune', 'vitamin', 'antioxidant', 'health'],
            'heart': ['heart', 'cholesterol', 'cardiac', 'blood pressure'],
            'anti-inflammatory': ['anti-inflammatory', 'inflammation', 'turmeric', 'ginger'],
            'energy': ['energy', 'vitality', 'stamina', 'protein', 'iron'],
            'traditional': ['traditional', 'ayurvedic', 'ancient', 'medicinal', 'herbal'],
          }
          const keywords = benefitKeywords[benefit] || [benefit]
          return keywords.some((keyword) => searchText.includes(keyword))
        })
      })
    }

    // Price range filter
    const priceFilter = searchParams.get('price')
    if (priceFilter) {
      const [min, max] = priceFilter.split('-').map(Number)
      filtered = filtered.filter((p) => p.price >= min && p.price <= max)
    }

    // Enhanced search filter - searches name, description, category, and flavor profiles
    const searchQuery = searchParams.get('search')
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter((p) => {
        const searchableText = [
          p.name,
          p.description,
          p.category?.name || '',
          ...(p.flavorProfiles?.map(fp => fp.name) || [])
        ].join(' ').toLowerCase()
        
        return searchableText.includes(query)
      })
    }

    // Sort
    const sortBy = searchParams.get('sort') || 'newest'
    if (sortBy === 'price-low') {
      filtered.sort((a, b) => a.price - b.price)
    } else if (sortBy === 'price-high') {
      filtered.sort((a, b) => b.price - a.price)
    } else if (sortBy === 'name') {
      filtered.sort((a, b) => a.name.localeCompare(b.name))
    }

    setFilteredProducts(filtered)
  }, [searchParams, initialProducts])

  if (filteredProducts.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-lg text-foreground/60 mb-4">No products found</p>
        <p className="text-sm text-foreground/40">
          Try adjusting your filters or search query
        </p>
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <p className="text-sm text-foreground/60">
          Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  )
}


