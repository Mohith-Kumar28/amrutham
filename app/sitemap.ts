import { MetadataRoute } from 'next'
import { client } from '@/lib/sanity/client'
import { groq } from 'next-sanity'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://amrutham.com' // Replace with your actual domain

  // Fetch all products
  const products = await client.fetch(
    groq`*[_type == "product" && inStock == true] { slug }`
  )

  // Fetch all categories
  const categories = await client.fetch(
    groq`*[_type == "category"] { slug }`
  )

  const productUrls = products.map((product: any) => ({
    url: `${baseUrl}/product/${product.slug.current}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }))

  const categoryUrls = categories.map((category: any) => ({
    url: `${baseUrl}/shop?category=${category.slug.current}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }))

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${baseUrl}/shop`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    ...productUrls,
    ...categoryUrls,
  ]
}


