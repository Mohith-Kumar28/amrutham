import { groq } from 'next-sanity'

// Get all categories
export const categoriesQuery = groq`
  *[_type == "category"] | order(name asc) {
    _id,
    name,
    slug,
    description,
    image
  }
`

// Get all flavor profiles
export const flavorProfilesQuery = groq`
  *[_type == "flavorProfile"] | order(name asc) {
    _id,
    name,
    slug,
    description,
    color
  }
`

// Get homepage content
export const homepageQuery = groq`
  *[_type == "homepage"][0] {
    heroSection,
    storySection,
    makingProcessSteps,
    testimonials,
    seoSettings
  }
`

// Get featured products
export const featuredProductsQuery = groq`
  *[_type == "product" && featured == true] | order(_createdAt desc) [0...8] {
    _id,
    name,
    slug,
    description,
    images,
    price,
    inStock,
    category->{
      name,
      slug
    },
    flavorProfiles[]->{
      name,
      slug,
      color
    }
  }
`

// Get all products with optional filters
export const productsQuery = groq`
  *[_type == "product" && inStock == true] | order(_createdAt desc) {
    _id,
    name,
    slug,
    description,
    images,
    price,
    inStock,
    category->{
      _id,
      name,
      slug
    },
    flavorProfiles[]->{
      _id,
      name,
      slug,
      color
    }
  }
`

// Get single product by slug
export const productBySlugQuery = groq`
  *[_type == "product" && slug.current == $slug][0] {
    _id,
    name,
    slug,
    description,
    longDescription,
    images,
    videos,
    price,
    inStock,
    ingredients,
    shelfLife,
    healthBenefits,
    maker,
    packagingDate,
    weight,
    servingSize,
    category->{
      name,
      slug
    },
    flavorProfiles[]->{
      name,
      slug,
      color
    },
    pairingProducts[]->{
      _id,
      name,
      slug,
      description,
      images,
      price,
      inStock
    }
  }
`

// Get site settings
export const settingsQuery = groq`
  *[_type == "settings"][0] {
    siteName,
    logo,
    contactInfo,
    whatsappNumber,
    socialMediaLinks,
    footerContent,
    policies,
    globalSEO
  }
`

// Get products by category
export const productsByCategoryQuery = groq`
  *[_type == "product" && category._ref == $categoryId && inStock == true] | order(_createdAt desc) {
    _id,
    name,
    slug,
    description,
    images,
    price,
    inStock,
    category->{
      name,
      slug
    },
    flavorProfiles[]->{
      name,
      slug,
      color
    }
  }
`

// Get products by flavor profile
export const productsByFlavorQuery = groq`
  *[_type == "product" && $flavorId in flavorProfiles[]._ref && inStock == true] | order(_createdAt desc) {
    _id,
    name,
    slug,
    description,
    images,
    price,
    inStock,
    category->{
      name,
      slug
    },
    flavorProfiles[]->{
      name,
      slug,
      color
    }
  }
`


