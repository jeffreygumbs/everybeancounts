import {defineArrayMember, defineField, defineType} from 'sanity'

export const service = defineType({
  name: 'service',
  title: 'Service',
  type: 'document',
  fields: [
    defineField({name: 'title', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'slug', type: 'slug', options: {source: 'title'}, validation: (Rule) => Rule.required()}),
    defineField({name: 'excerpt', type: 'text', rows: 3, validation: (Rule) => Rule.required()}),
    defineField({name: 'price', type: 'string'}),
    defineField({name: 'priceNote', type: 'string'}),
    defineField({name: 'icon', type: 'string'}),
    defineField({name: 'order', type: 'number'}),
    defineField({name: 'featured', type: 'boolean', initialValue: false}),
    defineField({name: 'heroImage', type: 'image', options: {hotspot: true}}),
    defineField({name: 'features', type: 'array', of: [defineArrayMember({type: 'feature'})]}),
    defineField({
      name: 'body',
      type: 'array',
      of: [defineArrayMember({type: 'block'}), defineArrayMember({type: 'image', options: {hotspot: true}})],
    }),
    defineField({name: 'seo', type: 'seo'}),
  ],
  orderings: [
    {title: 'Manual order', name: 'orderAsc', by: [{field: 'order', direction: 'asc'}]},
  ],
})
