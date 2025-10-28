import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'product',
  title: 'Product',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Product Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'name',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Short Description',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'longDescription',
      title: 'Long Description',
      type: 'array',
      of: [{ type: 'block' }],
    }),
    defineField({
      name: 'images',
      title: 'Product Images',
      type: 'array',
      of: [
        {
          type: 'image',
          options: {
            hotspot: true,
          },
          fields: [
            {
              name: 'alt',
              type: 'string',
              title: 'Alternative Text',
            },
          ],
        },
      ],
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: 'videos',
      title: 'Product Videos',
      type: 'array',
      of: [
        {
          type: 'file',
          options: {
            accept: 'video/*',
          },
        },
      ],
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'reference',
      to: [{ type: 'category' }],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'flavorProfiles',
      title: 'Flavor Profiles',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'flavorProfile' }] }],
    }),
    defineField({
      name: 'ingredients',
      title: 'Ingredients',
      type: 'array',
      of: [{ type: 'string' }],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'shelfLife',
      title: 'Shelf Life',
      type: 'object',
      fields: [
        {
          name: 'duration',
          title: 'Duration',
          type: 'number',
        },
        {
          name: 'unit',
          title: 'Unit',
          type: 'string',
          options: {
            list: [
              { title: 'Days', value: 'days' },
              { title: 'Weeks', value: 'weeks' },
              { title: 'Months', value: 'months' },
              { title: 'Years', value: 'years' },
            ],
          },
        },
      ],
    }),
    defineField({
      name: 'healthBenefits',
      title: 'Health Benefits',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'maker',
      title: 'Made By',
      type: 'object',
      fields: [
        {
          name: 'name',
          title: 'Maker Name',
          type: 'string',
        },
        {
          name: 'story',
          title: 'Maker Story',
          type: 'text',
          rows: 4,
        },
        {
          name: 'photo',
          title: 'Maker Photo',
          type: 'image',
          options: {
            hotspot: true,
          },
        },
      ],
    }),
    defineField({
      name: 'packagingDate',
      title: 'Packaging Date',
      type: 'date',
    }),
    defineField({
      name: 'price',
      title: 'Price',
      type: 'number',
      validation: (Rule) => Rule.required().min(0),
    }),
    defineField({
      name: 'inStock',
      title: 'In Stock',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'pairingProducts',
      title: 'Pairs Well With',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'product' }] }],
    }),
    defineField({
      name: 'weight',
      title: 'Weight',
      type: 'object',
      fields: [
        {
          name: 'value',
          title: 'Value',
          type: 'number',
        },
        {
          name: 'unit',
          title: 'Unit',
          type: 'string',
          options: {
            list: [
              { title: 'g (grams)', value: 'g' },
              { title: 'kg (kilograms)', value: 'kg' },
              { title: 'ml (milliliters)', value: 'ml' },
              { title: 'L (liters)', value: 'L' },
            ],
          },
        },
      ],
    }),
    defineField({
      name: 'servingSize',
      title: 'Serving Size',
      type: 'string',
      description: 'e.g., "1 tablespoon" or "50g"',
    }),
    defineField({
      name: 'featured',
      title: 'Featured Product',
      type: 'boolean',
      description: 'Show this product in trending/featured sections',
      initialValue: false,
    }),
  ],
  preview: {
    select: {
      title: 'name',
      media: 'images.0',
      subtitle: 'category.name',
    },
  },
})


