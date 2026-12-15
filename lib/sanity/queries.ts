export const homePageQuery = `*[_type == "homePage" && _id == "homePage"][0]{
  heroEyebrow,
  heroTitle,
  heroSubtitle,
  primaryCta,
  secondaryCta,
  heroBadge,
  stats,
  pricingHighlights,
  seo
}`

export const servicesQuery = `*[_type == "service"] | order(order asc, title asc){
  _id,
  title,
  slug,
  excerpt,
  price,
  priceNote,
  icon,
  order,
  featured,
  features,
  seo
}`

export const testimonialsQuery = `*[_type == "testimonial"] | order(order asc, _createdAt asc){
  _id,
  quote,
  author,
  company,
  featured,
  order
}`

export const siteSettingsQuery = `*[_type == "siteSettings" && _id == "siteSettings"][0]{
  businessName,
  phone,
  email,
  locationSummary,
  hoursSummary,
  appointmentNote,
  footerDescription,
  bookingCta
}`

export const activeEmploymentPostingsQuery = `*[_type == "employmentPosting" && active == true] | order(order asc, title asc){
  _id,
  title,
  slug,
  location,
  employmentType,
  summary,
  qualifications,
  active,
  order
}`

export const activeCommunityOrganizationsQuery = `*[_type == "communityOrganization" && active == true] | order(order asc, name asc){
  _id,
  name,
  description,
  url,
  category,
  active,
  order
}`

export const resourcePagesQuery = `*[_type == "resourcePage"] | order(title asc){
  _id,
  title,
  slug,
  description,
  sections,
  seo
}`

export const resourcePageBySlugQuery = `*[_type == "resourcePage" && slug.current == $slug][0]{
  _id,
  title,
  slug,
  description,
  sections,
  seo
}`

export const serviceBySlugQuery = `*[_type == "service" && slug.current == $slug][0]{
  _id,
  title,
  slug,
  excerpt,
  price,
  priceNote,
  icon,
  order,
  featured,
  features,
  body,
  seo
}`
