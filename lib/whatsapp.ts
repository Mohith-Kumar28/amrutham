import { CartItem } from './store/cartStore'

export function formatWhatsAppMessage(items: CartItem[], total: number): string {
  let message = '🛒 *Order Details*\n\n'
  
  items.forEach((item, index) => {
    message += `${index + 1}. *${item.name}*\n`
    message += `   Quantity: ${item.quantity}\n`
    message += `   Price: ₹${item.price.toFixed(2)}\n`
    message += `   Subtotal: ₹${(item.price * item.quantity).toFixed(2)}\n\n`
  })
  
  message += `*Grand Total: ₹${total.toFixed(2)}*\n\n`
  message += 'Please confirm the order and provide delivery details. Thank you!'
  
  return message
}

export function generateWhatsAppLink(whatsappNumber: string, message: string): string {
  const encodedMessage = encodeURIComponent(message)
  return `https://wa.me/${whatsappNumber}?text=${encodedMessage}`
}

export function openWhatsApp(items: CartItem[], total: number, whatsappNumber: string) {
  const message = formatWhatsAppMessage(items, total)
  const link = generateWhatsAppLink(whatsappNumber, message)
  window.open(link, '_blank')
}


