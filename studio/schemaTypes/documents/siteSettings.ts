import {defineField, defineType} from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  fields: [
    defineField({name: 'businessName', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'phone', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'email', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'locationSummary', type: 'string'}),
    defineField({name: 'hoursSummary', type: 'string'}),
    defineField({name: 'appointmentNote', type: 'text', rows: 3}),
    defineField({name: 'footerDescription', type: 'text', rows: 3}),
    defineField({name: 'bookingCta', type: 'cta'}),
  ],
})
