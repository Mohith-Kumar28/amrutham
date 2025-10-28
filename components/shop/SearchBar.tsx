'use client'

import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Search, Sparkles, X } from 'lucide-react'

export default function SearchBar() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '')
  const [isFocused, setIsFocused] = useState(false)

  useEffect(() => {
    setSearchQuery(searchParams.get('search') || '')
  }, [searchParams])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const params = new URLSearchParams(searchParams.toString())
    
    if (searchQuery.trim()) {
      params.set('search', searchQuery.trim())
    } else {
      params.delete('search')
    }
    
    router.push(`/shop?${params.toString()}`)
  }

  const clearSearch = () => {
    setSearchQuery('')
    const params = new URLSearchParams(searchParams.toString())
    params.delete('search')
    router.push(`/shop?${params.toString()}`)
  }

  return (
    <form onSubmit={handleSearch} className="relative">
      <div className={`relative flex items-center bg-linear-to-r from-sand/20 to-accent/10 rounded-2xl border-2 transition-all duration-300 ${
        isFocused 
          ? 'border-primary shadow-lg shadow-primary/10' 
          : 'border-primary/30 hover:border-primary/50'
      }`}>
        <div className="absolute left-4 flex items-center gap-2">
          <Search className={`w-5 h-5 transition-colors ${isFocused ? 'text-primary' : 'text-primary/60'}`} />
          {isFocused && <Sparkles className="w-4 h-4 text-primary/40 animate-pulse" />}
        </div>
        
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Search by name, category, flavor, or ingredient..."
          className="w-full px-4 py-4 pl-16 pr-24 bg-transparent rounded-2xl focus:outline-none font-medium text-foreground placeholder:text-foreground/40"
        />
        
        {searchQuery && (
          <button
            type="button"
            onClick={clearSearch}
            className="absolute right-16 p-1.5 hover:bg-muted/50 rounded-full transition-colors group"
            aria-label="Clear search"
          >
            <X className="w-4 h-4 text-foreground/40 group-hover:text-foreground" />
          </button>
        )}
        
        <button
          type="submit"
          className="absolute right-2 px-6 py-2 bg-primary hover:bg-brown text-white rounded-xl font-medium transition-all transform hover:scale-105 shadow-md"
        >
          Search
        </button>
      </div>
      
      {/* Search hints */}
      <div className="mt-2 flex flex-wrap gap-2 text-xs text-foreground/50">
        <span className="flex items-center gap-1">
          <Sparkles className="w-3 h-3" />
          Try: "spicy pickle", "honey", "traditional", "digestive health"
        </span>
      </div>
    </form>
  )
}


