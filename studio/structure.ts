import type {StructureResolver} from 'sanity/structure'

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Website content')
    .items([
      S.listItem()
        .title('Site settings')
        .id('siteSettings')
        .child(S.document().schemaType('siteSettings').documentId('siteSettings')),
      S.listItem()
        .title('Homepage')
        .id('homePage')
        .child(S.document().schemaType('homePage').documentId('homePage')),
      S.divider(),
      S.documentTypeListItem('service').title('Services'),
      S.documentTypeListItem('resourcePage').title('Resource pages'),
      S.documentTypeListItem('testimonial').title('Testimonials'),
      S.documentTypeListItem('employmentPosting').title('Employment postings'),
      S.documentTypeListItem('communityOrganization').title('Community organizations'),
      S.divider(),
      S.documentTypeListItem('contentPage').title('Other content pages'),
    ])
