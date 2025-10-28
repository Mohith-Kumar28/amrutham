import { client } from '@/lib/sanity/client'
import { categoriesQuery, flavorProfilesQuery, featuredProductsQuery } from '@/lib/sanity/queries'
import HeroSection from '@/components/home/HeroSection'
import CategoryShowcase from '@/components/home/CategoryShowcase'
import TrendingProducts from '@/components/home/TrendingProducts'
import StorySection from '@/components/home/StorySection'
import MakingProcessSection from '@/components/home/MakingProcessSection'
import FlavorProfilesSection from '@/components/home/FlavorProfilesSection'

export const revalidate = 60 // Revalidate every 60 seconds

async function getHomeData() {
  try {
    const [categories, flavorProfiles, featuredProducts] = await Promise.all([
      client.fetch(categoriesQuery),
      client.fetch(flavorProfilesQuery),
      client.fetch(featuredProductsQuery),
    ])

    return { categories, flavorProfiles, featuredProducts }
  } catch (error) {
    console.error('Error fetching home data:', error)
    return { categories: [], flavorProfiles: [], featuredProducts: [] }
  }
}

export default async function HomePage() {
  const { categories, flavorProfiles, featuredProducts } = await getHomeData()

  return (
    <>
      <HeroSection />
      <CategoryShowcase categories={categories} />
      <TrendingProducts products={featuredProducts} />
      <StorySection />
      <MakingProcessSection />
      <FlavorProfilesSection flavorProfiles={flavorProfiles} />
    </>
  )
}
