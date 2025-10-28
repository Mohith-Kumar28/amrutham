'use client'

import Image from 'next/image'
import Link from 'next/link'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import { urlFor } from '@/lib/sanity/client'
import { formatCurrency } from '@/lib/utils'
import { useCartStore } from '@/lib/store/cartStore'
import { ShoppingCart } from 'lucide-react'

interface Product {
  _id: string
  name: string
  slug: { current: string }
  description: string
  images: any[]
  price: number
  inStock: boolean
  flavorProfiles?: Array<{
    name: string
    color?: string
  }>
}

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const addToCart = useCartStore((state) => state.addToCart)

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault() // Prevent link navigation
    e.stopPropagation() // Stop event bubbling
    
    console.log('Adding to cart:', product.name)
    
    addToCart({
      _id: product._id,
      name: product.name,
      price: product.price,
      image: product.images?.[0] || null,
      slug: product.slug.current,
    })
  }

  return (
    <Card hover className="h-full overflow-hidden group">
      <Link href={`/product/${product.slug.current}`}>
        <div className="relative aspect-square overflow-hidden">
          {product.images && product.images[0] ? (
            <Image
              src={urlFor(product.images[0]).width(400).height(400).url()}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full bg-muted flex items-center justify-center">
              <ShoppingCart className="w-16 h-16 text-gray-300" />
            </div>
          )}
          {!product.inStock && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <Badge variant="danger">Out of Stock</Badge>
            </div>
          )}
        </div>
      </Link>

      <div className="p-4">
        <Link href={`/product/${product.slug.current}`}>
          <h3 className="font-semibold text-foreground mb-2 hover:text-primary transition-colors line-clamp-2 min-h-12">
            {product.name}
          </h3>
        </Link>

        <p className="text-sm text-foreground/60 mb-3 line-clamp-2">
          {product.description}
        </p>

        {product.flavorProfiles && product.flavorProfiles.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {product.flavorProfiles.slice(0, 3).map((flavor, idx) => (
              <Badge key={idx} className="text-xs">
                {flavor.name}
              </Badge>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between mt-4">
          <span className="text-lg font-bold text-primary">
            {formatCurrency(product.price)}
          </span>
          <Button
            size="sm"
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className="flex items-center gap-1"
          >
            <ShoppingCart className="w-4 h-4" />
            Add
          </Button>
        </div>
      </div>
    </Card>
  )
}

