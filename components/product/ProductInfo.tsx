'use client'

import { formatCurrency, formatDate } from '@/lib/utils'
import { useCartStore } from '@/lib/store/cartStore'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import { ShoppingCart, Leaf, Award, Calendar } from 'lucide-react'
import Link from 'next/link'

interface ProductInfoProps {
  product: any
}

export default function ProductInfo({ product }: ProductInfoProps) {
  const addToCart = useCartStore((state) => state.addToCart)

  const handleAddToCart = () => {
    addToCart({
      _id: product._id,
      name: product.name,
      price: product.price,
      image: product.images?.[0] || null,
      slug: product.slug.current,
    })
  }

  return (
    <div className="space-y-6">
      {/* Category */}
      {product.category && (
        <Link
          href={`/shop?category=${product.category.slug.current}`}
          className="inline-block text-sm text-primary hover:text-brown transition-colors"
        >
          {product.category.name}
        </Link>
      )}

      {/* Product Name */}
      <h1 className="text-4xl font-display font-bold text-foreground">
        {product.name}
      </h1>

      {/* Price */}
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-bold text-primary">
          {formatCurrency(product.price)}
        </span>
        {product.weight && (
          <span className="text-sm text-foreground/60">
            / {product.weight.value}{product.weight.unit}
          </span>
        )}
      </div>

      {/* Description */}
      <p className="text-lg text-foreground/70 leading-relaxed">
        {product.description}
      </p>

      {/* Flavor Profiles */}
      {product.flavorProfiles && product.flavorProfiles.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-foreground mb-2">Flavor Profile:</h3>
          <div className="flex flex-wrap gap-2">
            {product.flavorProfiles.map((flavor: any) => (
              <Badge
                key={flavor.slug.current}
                className="text-sm"
                style={{
                  backgroundColor: `${flavor.color || '#c8864f'}20`,
                  color: flavor.color || '#c8864f',
                }}
              >
                {flavor.name}
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* Quick Info */}
      <div className="grid grid-cols-2 gap-4 py-6 border-y border-gray-200">
        {product.shelfLife && (
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="w-4 h-4 text-primary" />
            <div>
              <p className="text-foreground/60">Shelf Life</p>
              <p className="font-medium text-foreground">
                {product.shelfLife.duration} {product.shelfLife.unit}
              </p>
            </div>
          </div>
        )}

        {product.packagingDate && (
          <div className="flex items-center gap-2 text-sm">
            <Award className="w-4 h-4 text-primary" />
            <div>
              <p className="text-foreground/60">Packaged On</p>
              <p className="font-medium text-foreground">
                {formatDate(product.packagingDate)}
              </p>
            </div>
          </div>
        )}

        <div className="flex items-center gap-2 text-sm col-span-2">
          <Leaf className="w-4 h-4 text-green-600" />
          <span className="text-green-700 font-medium">
            100% Natural • No Preservatives
          </span>
        </div>
      </div>

      {/* Add to Cart */}
      <div className="space-y-3">
        <Button
          onClick={handleAddToCart}
          disabled={!product.inStock}
          size="lg"
          className="w-full flex items-center justify-center gap-2"
        >
          <ShoppingCart className="w-5 h-5" />
          {product.inStock ? 'Add to Cart' : 'Out of Stock'}
        </Button>

        {!product.inStock && (
          <p className="text-sm text-red-600 text-center">
            This product is currently unavailable
          </p>
        )}
      </div>

      {/* Trust Badges */}
      <div className="bg-muted/30 rounded-xl p-4 space-y-2">
        <div className="flex items-center gap-2 text-sm text-foreground/70">
          <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
          <span>Handmade with traditional methods</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-foreground/70">
          <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
          <span>Sourced from local organic farms</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-foreground/70">
          <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
          <span>No artificial colors or flavors</span>
        </div>
      </div>
    </div>
  )
}


