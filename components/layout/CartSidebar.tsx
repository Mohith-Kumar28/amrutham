'use client'

import { useEffect, useState } from 'react'
import { useCartStore } from '@/lib/store/cartStore'
import { X, Plus, Minus, ShoppingBag, Send } from 'lucide-react'
import { cn, formatCurrency } from '@/lib/utils'
import { openWhatsApp } from '@/lib/whatsapp'
import Image from 'next/image'
import { urlFor } from '@/lib/sanity/client'
import Button from '@/components/ui/Button'

export default function CartSidebar() {
  const { items, isOpen, closeCart, updateQuantity, removeFromCart, getTotal } = useCartStore()
  const total = getTotal()
  const [mounted, setMounted] = useState(false)

  // Prevent hydration mismatch by only rendering after mount
  useEffect(() => {
    setMounted(true)
  }, [])

  const handleCheckout = () => {
    const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919876543210'
    openWhatsApp(items, total, whatsappNumber)
  }

  // Don't render until mounted to prevent hydration mismatch
  if (!mounted) return null

  return (
    <>
      {/* Overlay */}
      <div
        className={cn(
          'fixed inset-0 bg-black/50 z-40 transition-opacity duration-300',
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        )}
        onClick={closeCart}
      />

      {/* Sidebar */}
      <div
        className={cn(
          'fixed right-0 top-0 h-full w-full sm:w-96 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out flex flex-col',
          isOpen ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-display font-bold text-foreground flex items-center gap-2">
            <ShoppingBag className="w-5 h-5" />
            Your Cart ({items.length})
          </h2>
          <button
            onClick={closeCart}
            className="p-2 hover:bg-muted rounded-full transition-colors"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 mb-4">Your cart is empty</p>
              <Button onClick={closeCart}>Continue Shopping</Button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item._id} className="flex gap-4 bg-muted/30 p-4 rounded-lg">
                  {/* Product Image */}
                  <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0 bg-white">
                    {item.image ? (
                      <Image
                        src={urlFor(item.image).width(80).height(80).url()}
                        alt={item.name}
                        width={80}
                        height={80}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-muted flex items-center justify-center">
                        <ShoppingBag className="w-8 h-8 text-gray-400" />
                      </div>
                    )}
                  </div>

                  {/* Product Info */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-sm text-foreground truncate mb-1">
                      {item.name}
                    </h3>
                    <p className="text-sm text-primary font-semibold mb-2">
                      {formatCurrency(item.price)}
                    </p>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item._id, item.quantity - 1)}
                        className="w-7 h-7 rounded-full bg-white hover:bg-gray-100 flex items-center justify-center transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-8 text-center font-medium text-sm">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item._id, item.quantity + 1)}
                        className="w-7 h-7 rounded-full bg-white hover:bg-gray-100 flex items-center justify-center transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => removeFromCart(item._id)}
                        className="ml-auto text-xs text-red-500 hover:text-red-700 transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer with Total and Checkout */}
        {items.length > 0 && (
          <div className="border-t border-gray-200 p-6 space-y-4">
            <div className="flex items-center justify-between text-lg font-semibold">
              <span className="text-foreground">Total:</span>
              <span className="text-primary">{formatCurrency(total)}</span>
            </div>
            <Button
              onClick={handleCheckout}
              size="lg"
              className="w-full flex items-center justify-center gap-2"
            >
              <Send className="w-5 h-5" />
              Order via WhatsApp
            </Button>
            <p className="text-xs text-gray-500 text-center">
              You&apos;ll be redirected to WhatsApp to complete your order
            </p>
          </div>
        )}
      </div>
    </>
  )
}

