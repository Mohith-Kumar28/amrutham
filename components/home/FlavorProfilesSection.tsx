'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

interface FlavorProfile {
  _id: string
  name: string
  slug: { current: string }
  description?: string
  color?: string
}

interface FlavorProfilesSectionProps {
  flavorProfiles: FlavorProfile[]
}

export default function FlavorProfilesSection({ flavorProfiles }: FlavorProfilesSectionProps) {
  if (!flavorProfiles || flavorProfiles.length === 0) {
    return null
  }

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-2 bg-secondary/10 text-secondary rounded-full text-sm font-medium mb-4">
              Flavor Profiles
            </span>
            <h2 className="text-4xl font-display font-bold text-foreground mb-4">
              Discover Your Perfect Taste
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              From spicy to sweet, tangy to mild – explore our diverse range of flavors
            </p>
          </motion.div>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {flavorProfiles.map((flavor, index) => (
            <motion.div
              key={flavor._id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <Link
                href={`/shop?flavor=${flavor.slug.current}`}
                className="group block"
              >
                <div
                  className="px-8 py-4 rounded-full border-2 transition-all hover:shadow-lg hover:scale-105"
                  style={{
                    borderColor: flavor.color || '#c8864f',
                    backgroundColor: `${flavor.color || '#c8864f'}10`,
                  }}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="font-semibold text-lg"
                      style={{ color: flavor.color || '#c8864f' }}
                    >
                      {flavor.name}
                    </span>
                    <ArrowRight
                      className="w-5 h-5 opacity-0 group-hover:opacity-100 -ml-2 group-hover:ml-0 transition-all"
                      style={{ color: flavor.color || '#c8864f' }}
                    />
                  </div>
                  {flavor.description && (
                    <p className="text-xs text-foreground/60 mt-1">
                      {flavor.description}
                    </p>
                  )}
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}


