import ProductCard from '@/components/shop/ProductCard'

interface PairingProductsProps {
  products: any[]
}

export default function PairingProducts({ products }: PairingProductsProps) {
  if (!products || products.length === 0) {
    return null
  }

  return (
    <div className="border-t border-gray-200 pt-12">
      <h2 className="text-2xl font-display font-bold text-foreground mb-6">
        Pairs Well With
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  )
}


