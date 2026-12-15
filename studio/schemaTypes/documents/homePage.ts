import {defineArrayMember, defineField, defineType} from 'sanity'

export const homePage = defineType({
  name: 'homePage',
  title: 'Home page',
  type: 'document',
  fields: [
    defineField({name: 'heroEyebrow', type: 'string'}),
    defineField({name: 'heroTitle', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'heroSubtitle', type: 'text', rows: 3}),
    defineField({name: 'primaryCta', type: 'cta'}),
    defineField({name: 'secondaryCta', type: 'cta'}),
    defineField({name: 'heroBadge', type: 'string'}),
    defineField({name: 'stats', type: 'array', of: [defineArrayMember({type: 'stat'})]}),
    defineField({name: 'pricingHighlights', type: 'array', of: [defineArrayMember({type: 'pricingCard'})]}),
    defineField({name: 'seo', type: 'seo'}),
  ],
})
