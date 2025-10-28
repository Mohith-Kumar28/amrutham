'use client'

import { motion } from 'framer-motion'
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

interface TrendingProductsProps {
  products: Product[]
}

export default function TrendingProducts({ products }: TrendingProductsProps) {
  const { addToCart } = useCartStore()

  if (!products || products.length === 0) {
    return null
  }

  const handleAddToCart = (product: Product) => {
    addToCart({
      _id: product._id,
      name: product.name,
      price: product.price,
      image: product.images?.[0] || null,
      slug: product.slug.current,
    })
  }

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
              Popular Picks
            </span>
            <h2 className="text-4xl font-display font-bold text-foreground mb-4">
              Trending Products
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Our most loved products, handpicked by customers like you
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <motion.div
              key={product._id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card hover className="h-full overflow-hidden">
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
                    <h3 className="font-semibold text-foreground mb-2 hover:text-primary transition-colors line-clamp-2">
                      {product.name}
                    </h3>
                  </Link>

                  {product.flavorProfiles && product.flavorProfiles.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-3">
                      {product.flavorProfiles.slice(0, 2).map((flavor, idx) => (
                        <Badge key={idx} className="text-xs">
                          {flavor.name}
                        </Badge>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-primary">
                      {formatCurrency(product.price)}
                    </span>
                    <Button
                      size="sm"
                      onClick={() => handleAddToCart(product)}
                      disabled={!product.inStock}
                      className="flex items-center gap-1"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      Add
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/shop">
            <Button size="lg" variant="outline">
              View All Products
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}


