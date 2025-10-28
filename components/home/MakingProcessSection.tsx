'use client'

import { motion } from 'framer-motion'
import { Sprout, Flame, Package, CheckCircle } from 'lucide-react'

export default function MakingProcessSection() {
  const steps = [
    {
      icon: Sprout,
      title: 'Fresh Harvest',
      description: 'We carefully select the finest ingredients from our organic farms and trusted local growers.',
    },
    {
      icon: Flame,
      title: 'Traditional Cooking',
      description: 'Using time-honored methods and grandmother\'s secret recipes passed down for generations.',
    },
    {
      icon: Package,
      title: 'Hygienic Packaging',
      description: 'Each product is carefully packaged in clean, airtight containers to preserve freshness.',
    },
    {
      icon: CheckCircle,
      title: 'Quality Assured',
      description: 'Every batch is thoroughly checked to ensure it meets our high standards of quality.',
    },
  ]

  return (
    <section id="process" className="py-20 bg-linear-to-b from-muted/30 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-2 bg-secondary/10 text-secondary rounded-full text-sm font-medium mb-4">
              Our Process
            </span>
            <h2 className="text-4xl font-display font-bold text-foreground mb-4">
              How We Make Our Products
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              From farm to jar, every step is carefully executed to bring you the authentic taste of our village
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative"
              >
                <div className="text-center">
                  {/* Step Number */}
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm">
                    {index + 1}
                  </div>

                  {/* Icon */}
                  <div className="w-20 h-20 rounded-full bg-linear-to-br from-primary/20 to-secondary/20 flex items-center justify-center mx-auto mb-6 mt-4">
                    <Icon className="w-10 h-10 text-primary" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-display font-semibold text-foreground mb-3">
                    {step.title}
                  </h3>
                  <p className="text-foreground/70 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Connector Line (except for last item) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-[60%] w-[80%] h-0.5 bg-linear-to-r from-primary/30 to-transparent" />
                )}
              </motion.div>
            )
          })}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 bg-white rounded-2xl p-8 shadow-lg border-2 border-primary/10"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-display font-bold text-primary mb-2">100%</div>
              <div className="text-foreground/70">Natural Ingredients</div>
            </div>
            <div>
              <div className="text-4xl font-display font-bold text-primary mb-2">0</div>
              <div className="text-foreground/70">Artificial Preservatives</div>
            </div>
            <div>
              <div className="text-4xl font-display font-bold text-primary mb-2">3+</div>
              <div className="text-foreground/70">Generations of Recipes</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

