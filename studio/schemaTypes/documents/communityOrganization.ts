import {defineField, defineType} from 'sanity'

export const communityOrganization = defineType({
  name: 'communityOrganization',
  title: 'Community organization',
  type: 'document',
  fields: [
    defineField({name: 'name', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'description', type: 'text', rows: 3}),
    defineField({name: 'url', type: 'url'}),
    defineField({name: 'logo', type: 'image', options: {hotspot: true}}),
    defineField({name: 'category', type: 'string'}),
    defineField({name: 'active', type: 'boolean', initialValue: true}),
    defineField({name: 'order', type: 'number'}),
  ],
})
