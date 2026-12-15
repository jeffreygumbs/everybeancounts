import {defineArrayMember, defineField, defineType} from 'sanity'

export const employmentPosting = defineType({
  name: 'employmentPosting',
  title: 'Employment posting',
  type: 'document',
  fields: [
    defineField({name: 'title', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'slug', type: 'slug', options: {source: 'title'}, validation: (Rule) => Rule.required()}),
    defineField({name: 'location', type: 'string'}),
    defineField({name: 'employmentType', type: 'string'}),
    defineField({name: 'summary', type: 'text', rows: 3}),
    defineField({name: 'responsibilities', type: 'array', of: [defineArrayMember({type: 'string'})]}),
    defineField({name: 'qualifications', type: 'array', of: [defineArrayMember({type: 'string'})]}),
    defineField({name: 'active', type: 'boolean', initialValue: true}),
    defineField({name: 'order', type: 'number'}),
    defineField({name: 'seo', type: 'seo'}),
  ],
})
