import {defineField, defineType} from 'sanity'

export const pricingCard = defineType({
  name: 'pricingCard',
  title: 'Pricing card',
  type: 'object',
  fields: [
    defineField({name: 'title', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'price', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'description', type: 'text', rows: 3}),
  ],
})
