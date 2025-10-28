'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { 
  X, 
  Flame, 
  Droplet, 
  Sparkles, 
  Heart, 
  Shield, 
  Zap,
  Leaf,
  Sun,
  Crown,
  Filter
} from 'lucide-react'
import Button from '@/components/ui/Button'
import { useState } from 'react'

interface Category {
  _id: string
  name: string
  slug: { current: string }
}

interface FlavorProfile {
  _id: string
  name: string
  slug: { current: string }
  color?: string
}

interface FilterSidebarProps {
  categories: Category[]
  flavorProfiles: FlavorProfile[]
}

// Traditional benefit filters
const healthBenefits = [
  { name: 'Digestive Health', icon: Zap, value: 'digestive' },
  { name: 'Immunity Boost', icon: Shield, value: 'immunity' },
  { name: 'Heart Health', icon: Heart, value: 'heart' },
  { name: 'Anti-inflammatory', icon: Leaf, value: 'anti-inflammatory' },
  { name: 'Energy & Vitality', icon: Sun, value: 'energy' },
  { name: 'Traditional Medicine', icon: Sparkles, value: 'traditional' },
]

// Price ranges
const priceRanges = [
  { label: 'Under ₹200', min: 0, max: 200 },
  { label: '₹200 - ₹400', min: 200, max: 400 },
  { label: '₹400 - ₹600', min: 400, max: 600 },
  { label: '₹600 - ₹1000', min: 600, max: 1000 },
  { label: 'Above ₹1000', min: 1000, max: 999999 },
]

export default function FilterSidebar({ categories, flavorProfiles }: FilterSidebarProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [expandedSections, setExpandedSections] = useState({
    category: true,
    flavor: true,
    price: false,
    benefits: false,
  })

  const currentCategory = searchParams.get('category')
  const currentFlavors = searchParams.get('flavor')?.split(',') || []
  const currentBenefits = searchParams.get('benefits')?.split(',') || []
  const currentPriceRange = searchParams.get('price')
  const currentSearch = searchParams.get('search')

  const updateFilters = (key: string, value: string | null) => {
    const params = new URLSearchParams(searchParams.toString())
    
    if (value) {
      params.set(key, value)
    } else {
      params.delete(key)
    }
    
    router.push(`/shop?${params.toString()}`)
  }

  const toggleFlavor = (flavorSlug: string) => {
    const params = new URLSearchParams(searchParams.toString())
    let flavors = currentFlavors.filter(Boolean)
    
    if (flavors.includes(flavorSlug)) {
      flavors = flavors.filter((f) => f !== flavorSlug)
    } else {
      flavors.push(flavorSlug)
    }
    
    if (flavors.length > 0) {
      params.set('flavor', flavors.join(','))
    } else {
      params.delete('flavor')
    }
    
    router.push(`/shop?${params.toString()}`)
  }

  const toggleBenefit = (benefitValue: string) => {
    const params = new URLSearchParams(searchParams.toString())
    let benefits = currentBenefits.filter(Boolean)
    
    if (benefits.includes(benefitValue)) {
      benefits = benefits.filter((b) => b !== benefitValue)
    } else {
      benefits.push(benefitValue)
    }
    
    if (benefits.length > 0) {
      params.set('benefits', benefits.join(','))
    } else {
      params.delete('benefits')
    }
    
    router.push(`/shop?${params.toString()}`)
  }

  const clearFilters = () => {
    router.push('/shop')
  }

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }))
  }

  const hasFilters = currentCategory || currentFlavors.length > 0 || currentBenefits.length > 0 || currentPriceRange || currentSearch

  return (
    <div className="bg-linear-to-br from-sand/20 via-white to-accent/10 rounded-2xl p-6 shadow-lg sticky top-24 border-2 border-primary/20">
      {/* Header with Traditional Pattern */}
      <div className="relative mb-6 pb-4 border-b-2 border-primary/30">
        <div className="absolute -top-2 left-0 w-full h-1 bg-linear-to-r from-transparent via-primary to-transparent opacity-50" />
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-primary" />
            <h3 className="font-display font-bold text-xl text-foreground">
              Filter Products
            </h3>
          </div>
          {hasFilters && (
            <button
              onClick={clearFilters}
              className="text-sm text-primary hover:text-brown transition-colors flex items-center gap-1 bg-muted/50 px-3 py-1 rounded-full"
            >
              <X className="w-3 h-3" />
              Clear All
            </button>
          )}
        </div>
      </div>

      {/* Categories */}
      {categories && categories.length > 0 && (
        <div className="mb-6">
          <button
            onClick={() => toggleSection('category')}
            className="w-full flex items-center justify-between mb-3 font-display font-semibold text-foreground hover:text-primary transition-colors"
          >
            <span className="flex items-center gap-2">
              <Crown className="w-4 h-4 text-primary" />
              Categories
            </span>
            <span className="text-xs">{expandedSections.category ? '▼' : '▶'}</span>
          </button>
          {expandedSections.category && (
            <div className="space-y-2 pl-1">
              {categories.map((category) => (
                <button
                  key={category._id}
                  onClick={() =>
                    updateFilters(
                      'category',
                      currentCategory === category.slug.current ? null : category.slug.current
                    )
                  }
                  className={`w-full text-left px-4 py-2.5 rounded-lg transition-all border-l-4 ${
                    currentCategory === category.slug.current
                      ? 'bg-primary text-white border-brown shadow-md transform scale-105'
                      : 'hover:bg-sand/30 text-foreground border-transparent hover:border-primary/30'
                  }`}
                >
                  <span className="text-sm font-medium">{category.name}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Flavor Profiles */}
      {flavorProfiles && flavorProfiles.length > 0 && (
        <div className="mb-6">
          <button
            onClick={() => toggleSection('flavor')}
            className="w-full flex items-center justify-between mb-3 font-display font-semibold text-foreground hover:text-primary transition-colors"
          >
            <span className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" />
              Taste Profile
            </span>
            <span className="text-xs">{expandedSections.flavor ? '▼' : '▶'}</span>
          </button>
          {expandedSections.flavor && (
            <div className="space-y-2 pl-1">
              {flavorProfiles.map((flavor) => {
                const Icon = flavor.name.toLowerCase().includes('spicy') ? Flame :
                           flavor.name.toLowerCase().includes('sour') || flavor.name.toLowerCase().includes('tangy') ? Droplet :
                           Sparkles
                
                return (
                  <button
                    key={flavor._id}
                    onClick={() => toggleFlavor(flavor.slug.current)}
                    className={`w-full text-left px-4 py-2.5 rounded-lg transition-all border-2 ${
                      currentFlavors.includes(flavor.slug.current)
                        ? 'border-primary bg-primary/10 text-primary shadow-sm'
                        : 'border-sand/40 hover:border-primary/50 hover:bg-sand/20 text-foreground'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Icon className="w-3.5 h-3.5" style={{ color: flavor.color || '#c8864f' }} />
                      <span className="text-sm font-medium">{flavor.name}</span>
                      {currentFlavors.includes(flavor.slug.current) && (
                        <span className="ml-auto text-xs bg-primary text-white px-2 py-0.5 rounded-full">✓</span>
                      )}
                    </div>
                  </button>
                )
              })}
            </div>
          )}
        </div>
      )}

      {/* Health Benefits */}
      <div className="mb-6">
        <button
          onClick={() => toggleSection('benefits')}
          className="w-full flex items-center justify-between mb-3 font-display font-semibold text-foreground hover:text-primary transition-colors"
        >
          <span className="flex items-center gap-2">
            <Heart className="w-4 h-4 text-primary" />
            Health Benefits
          </span>
          <span className="text-xs">{expandedSections.benefits ? '▼' : '▶'}</span>
        </button>
        {expandedSections.benefits && (
          <div className="space-y-2 pl-1">
            {healthBenefits.map((benefit) => {
              const Icon = benefit.icon
              return (
                <button
                  key={benefit.value}
                  onClick={() => toggleBenefit(benefit.value)}
                  className={`w-full text-left px-4 py-2.5 rounded-lg transition-all border-2 ${
                    currentBenefits.includes(benefit.value)
                      ? 'border-secondary bg-secondary/10 text-secondary shadow-sm'
                      : 'border-sand/40 hover:border-secondary/50 hover:bg-sand/20 text-foreground'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Icon className="w-3.5 h-3.5 text-secondary" />
                    <span className="text-sm">{benefit.name}</span>
                    {currentBenefits.includes(benefit.value) && (
                      <span className="ml-auto text-xs bg-secondary text-white px-2 py-0.5 rounded-full">✓</span>
                    )}
                  </div>
                </button>
              )
            })}
          </div>
        )}
      </div>

      {/* Price Range */}
      <div className="mb-6">
        <button
          onClick={() => toggleSection('price')}
          className="w-full flex items-center justify-between mb-3 font-display font-semibold text-foreground hover:text-primary transition-colors"
        >
          <span className="flex items-center gap-2">
            <Crown className="w-4 h-4 text-primary" />
            Price Range
          </span>
          <span className="text-xs">{expandedSections.price ? '▼' : '▶'}</span>
        </button>
        {expandedSections.price && (
          <div className="space-y-2 pl-1">
            {priceRanges.map((range, index) => {
              const rangeValue = `${range.min}-${range.max}`
              return (
                <button
                  key={index}
                  onClick={() => updateFilters('price', currentPriceRange === rangeValue ? null : rangeValue)}
                  className={`w-full text-left px-4 py-2.5 rounded-lg transition-all border-l-4 ${
                    currentPriceRange === rangeValue
                      ? 'bg-accent text-brown border-primary shadow-md'
                      : 'hover:bg-sand/30 text-foreground border-transparent hover:border-accent'
                  }`}
                >
                  <span className="text-sm font-medium">{range.label}</span>
                </button>
              )
            })}
          </div>
        )}
      </div>

      {/* Sort - Traditional Style */}
      <div className="pt-4 border-t-2 border-primary/20">
        <label className="flex items-center gap-2 font-display font-semibold text-foreground mb-3">
          <Sparkles className="w-4 h-4 text-primary" />
          Sort By
        </label>
        <select
          onChange={(e) => updateFilters('sort', e.target.value)}
          value={searchParams.get('sort') || 'newest'}
          className="w-full px-4 py-2.5 rounded-lg border-2 border-primary/30 bg-white focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium text-sm"
        >
          <option value="newest">🌟 Newest Arrivals</option>
          <option value="price-low">💰 Price: Low to High</option>
          <option value="price-high">👑 Price: High to Low</option>
          <option value="name">🔤 Name: A to Z</option>
        </select>
      </div>

      {/* Decorative Pattern */}
      <div className="mt-6 pt-4 border-t-2 border-primary/20">
        <div className="flex items-center justify-center gap-2 text-primary/40">
          <div className="w-8 h-0.5 bg-linear-to-r from-transparent to-primary/40" />
          <Leaf className="w-4 h-4" />
          <div className="w-8 h-0.5 bg-linear-to-l from-transparent to-primary/40" />
        </div>
      </div>
    </div>
  )
}


