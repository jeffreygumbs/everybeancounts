import { getTestimonials } from '@/lib/sanity/fetch'
import TestimonialsClient from '../components/pages/TestimonialsClient'

const fallbackTestimonials = [
  {
    quote: 'We are so, so, so happy to have you doing our taxes! Wow – we never in a million years expected that return. It really saved our day.',
    author: 'Lindsay and Darrell',
  },
  {
    quote: "Thank you very much for the work your firm has done. From the initial consultation to the completion of my corporate year end, I've felt respected and well taken care of. I appreciated the attention to detail and the professional approach.",
    author: 'Amanda Smith',
    company: 'Panorama Decor Ltd.',
  },
  {
    quote: 'Very few accountants will invest that extra time to ensure your business is in order. The team has been there for me since I started as a new small business owner with diverse needs from bookkeeping through to corporate taxes.',
    author: 'Ryan Sales',
    company: 'Accounting Corp.',
  },
  {
    quote: 'We have been very happy working with Every Bean Counts. They deal with matters in a timely manner, which we have had trouble with at other accounting firms. Very satisfied!',
    author: 'Ross and Simone Moresco',
    company: 'Moresco Consulting Ltd.',
  },
]

export default async function Testimonials() {
  const testimonials = await getTestimonials()
  const items = testimonials === null
    ? fallbackTestimonials
    : testimonials.map((testimonial) => ({
        quote: testimonial.quote,
        author: testimonial.author,
        company: testimonial.company,
      }))

  return <TestimonialsClient testimonials={items} />
}
