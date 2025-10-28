'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import { PortableText } from '@portabletext/react'

interface ProductDetailsProps {
  product: any
}

export default function ProductDetails({ product }: ProductDetailsProps) {
  const [openSection, setOpenSection] = useState<string | null>('ingredients')

  const sections = [
    {
      id: 'ingredients',
      title: 'Ingredients',
      content: product.ingredients,
      type: 'list',
    },
    {
      id: 'benefits',
      title: 'Health Benefits',
      content: product.healthBenefits,
      type: 'list',
    },
    {
      id: 'description',
      title: 'Detailed Description',
      content: product.longDescription,
      type: 'richtext',
    },
    {
      id: 'maker',
      title: 'Made By',
      content: product.maker,
      type: 'maker',
    },
  ].filter((section) => section.content)

  return (
    <div className="border-t border-gray-200 pt-12">
      <h2 className="text-2xl font-display font-bold text-foreground mb-6">
        Product Details
      </h2>

      <div className="space-y-4">
        {sections.map((section) => (
          <div
            key={section.id}
            className="border border-gray-200 rounded-xl overflow-hidden"
          >
            <button
              onClick={() =>
                setOpenSection(openSection === section.id ? null : section.id)
              }
              className="w-full flex items-center justify-between p-6 hover:bg-muted/30 transition-colors"
            >
              <h3 className="font-semibold text-lg text-foreground">
                {section.title}
              </h3>
              <ChevronDown
                className={cn(
                  'w-5 h-5 text-foreground/60 transition-transform',
                  openSection === section.id && 'rotate-180'
                )}
              />
            </button>

            <div
              className={cn(
                'overflow-hidden transition-all duration-300',
                openSection === section.id ? 'max-h-[2000px]' : 'max-h-0'
              )}
            >
              <div className="px-6 pb-6">
                {section.type === 'list' && Array.isArray(section.content) && (
                  <ul className="space-y-2">
                    {section.content.map((item: string, index: number) => (
                      <li
                        key={index}
                        className="flex items-start gap-2 text-foreground/70"
                      >
                        <span className="text-primary mt-1">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.type === 'richtext' && section.content && (
                  <div className="prose prose-sm max-w-none text-foreground/70">
                    <PortableText value={section.content} />
                  </div>
                )}

                {section.type === 'maker' && section.content && (
                  <div className="bg-muted/30 rounded-lg p-4">
                    {section.content.name && (
                      <p className="font-semibold text-foreground mb-2">
                        {section.content.name}
                      </p>
                    )}
                    {section.content.story && (
                      <p className="text-foreground/70 leading-relaxed">
                        {section.content.story}
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}


