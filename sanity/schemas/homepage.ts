import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'homepage',
  title: 'Homepage',
  type: 'document',
  fields: [
    defineField({
      name: 'heroSection',
      title: 'Hero Section',
      type: 'object',
      fields: [
        {
          name: 'title',
          title: 'Hero Title',
          type: 'string',
          validation: (Rule) => Rule.required(),
        },
        {
          name: 'subtitle',
          title: 'Hero Subtitle',
          type: 'text',
          rows: 2,
        },
        {
          name: 'images',
          title: 'Hero Images',
          type: 'array',
          of: [
            {
              type: 'image',
              options: { hotspot: true },
            },
          ],
        },
        {
          name: 'video',
          title: 'Hero Background Video',
          type: 'file',
          options: {
            accept: 'video/*',
          },
        },
      ],
    }),
    defineField({
      name: 'storySection',
      title: 'Our Story Section',
      type: 'object',
      fields: [
        {
          name: 'title',
          title: 'Story Title',
          type: 'string',
        },
        {
          name: 'content',
          title: 'Story Content',
          type: 'array',
          of: [{ type: 'block' }],
        },
        {
          name: 'images',
          title: 'Story Images',
          type: 'array',
          of: [
            {
              type: 'image',
              options: { hotspot: true },
            },
          ],
        },
        {
          name: 'videos',
          title: 'Story Videos',
          type: 'array',
          of: [
            {
              type: 'file',
              options: { accept: 'video/*' },
            },
          ],
        },
      ],
    }),
    defineField({
      name: 'makingProcessSteps',
      title: 'Making Process Steps',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'title',
              title: 'Step Title',
              type: 'string',
            },
            {
              name: 'description',
              title: 'Step Description',
              type: 'text',
              rows: 3,
            },
            {
              name: 'image',
              title: 'Step Image',
              type: 'image',
              options: { hotspot: true },
            },
          ],
        },
      ],
    }),
    defineField({
      name: 'testimonials',
      title: 'Customer Testimonials',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'name',
              title: 'Customer Name',
              type: 'string',
            },
            {
              name: 'quote',
              title: 'Testimonial',
              type: 'text',
              rows: 3,
            },
            {
              name: 'image',
              title: 'Customer Photo',
              type: 'image',
              options: { hotspot: true },
            },
          ],
        },
      ],
    }),
    defineField({
      name: 'seoSettings',
      title: 'SEO Settings',
      type: 'object',
      fields: [
        {
          name: 'metaTitle',
          title: 'Meta Title',
          type: 'string',
        },
        {
          name: 'metaDescription',
          title: 'Meta Description',
          type: 'text',
          rows: 2,
        },
        {
          name: 'keywords',
          title: 'Keywords',
          type: 'array',
          of: [{ type: 'string' }],
        },
        {
          name: 'ogImage',
          title: 'Open Graph Image',
          type: 'image',
          options: { hotspot: true },
        },
      ],
    }),
  ],
})


