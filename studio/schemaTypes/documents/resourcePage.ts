import {defineArrayMember, defineField, defineType} from 'sanity'

export const resourcePage = defineType({
  name: 'resourcePage',
  title: 'Resource page',
  type: 'document',
  fields: [
    defineField({name: 'title', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'slug', type: 'slug', options: {source: 'title'}, validation: (Rule) => Rule.required()}),
    defineField({name: 'description', type: 'text', rows: 3}),
    defineField({name: 'sections', type: 'array', of: [defineArrayMember({type: 'contentSection'})]}),
    defineField({name: 'body', type: 'array', of: [defineArrayMember({type: 'block'})]}),
    defineField({name: 'seo', type: 'seo'}),
  ],
})
