'use client'

import { motion } from 'framer-motion'
import { Heart, Leaf, Users } from 'lucide-react'

export default function StorySection() {
  return (
    <section id="story" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
              Our Heritage
            </span>
            <h2 className="text-4xl font-display font-bold text-foreground mb-6">
              From Our Village to Your Table
            </h2>
            <div className="space-y-4 text-foreground/70 leading-relaxed">
              <p>
                Nestled in the heart of rural India, our village has been crafting authentic, 
                traditional products for generations. Every jar of pickle, every spoonful of powder, 
                and every drop of honey tells a story of our ancestors&apos; wisdom and love.
              </p>
              <p>
                Our grandmother&apos;s recipes, carefully preserved and passed down through the family, 
                form the foundation of everything we make. We use only the finest locally-sourced 
                ingredients, grown in our own fields and neighboring farms, ensuring that every 
                product is as fresh and natural as possible.
              </p>
              <p>
                No chemicals, no preservatives, no shortcuts – just pure, wholesome goodness made 
                with the same care and attention that our grandmothers put into their cooking.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 gap-6"
          >
            <div className="bg-muted/30 rounded-2xl p-8 border-2 border-primary/10">
              <Heart className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-xl font-display font-semibold text-foreground mb-2">
                Made with Love
              </h3>
              <p className="text-foreground/70">
                Every product is handcrafted with care and dedication, just like grandmother 
                used to make in her kitchen.
              </p>
            </div>

            <div className="bg-muted/30 rounded-2xl p-8 border-2 border-secondary/10">
              <Leaf className="w-10 h-10 text-secondary mb-4" />
              <h3 className="text-xl font-display font-semibold text-foreground mb-2">
                100% Natural
              </h3>
              <p className="text-foreground/70">
                We use only natural ingredients sourced from local farms, with no chemicals 
                or artificial preservatives.
              </p>
            </div>

            <div className="bg-muted/30 rounded-2xl p-8 border-2 border-primary/10">
              <Users className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-xl font-display font-semibold text-foreground mb-2">
                Community Driven
              </h3>
              <p className="text-foreground/70">
                Supporting local farmers and artisans, keeping traditional methods alive in 
                our village community.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}


