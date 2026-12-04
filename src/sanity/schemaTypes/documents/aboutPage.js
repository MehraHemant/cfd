import {InfoOutlineIcon} from '@sanity/icons/InfoOutline'
import {defineArrayMember, defineField, defineType} from 'sanity'

// Sections are listed in the order they appear on the page (/about), top to bottom.
const section = (name, title, description, collapsed = true) => ({
  name,
  title,
  description,
  options: {collapsible: true, collapsed},
})

export const aboutPage = defineType({
  name: 'aboutPage',
  title: 'CFD page',
  type: 'document',
  icon: InfoOutlineIcon,
  fieldsets: [
    section('store', '2. Store inside view', 'The slider of store photos. (1. is the Intro section, edited separately.)', false),
    section('benefits', '3. Benefits section', 'The benefit cards themselves are edited under CFD page → Benefits.'),
    section('caseStudies', '4. Case studies section', 'The case studies themselves are edited under CFD page → Case studies.'),
    section('pricing', '5. Costing plan section', 'The package/pricing images at the bottom.'),
  ],
  fields: [
    defineField({name: 'storeHeading', title: 'Heading', type: 'string', fieldset: 'store'}),
    defineField({
      name: 'storeSlides',
      title: 'Slides',
      type: 'array',
      fieldset: 'store',
      description: 'Drag to reorder.',
      of: [defineArrayMember({type: 'imageWithAlt'})],
    }),
    defineField({name: 'benefitsHeading', title: 'Heading', type: 'string', fieldset: 'benefits'}),
    defineField({name: 'caseStudyHeading', title: 'Heading', type: 'string', fieldset: 'caseStudies'}),
    defineField({name: 'pricingHeading', title: 'Heading', type: 'string', fieldset: 'pricing'}),
    defineField({
      name: 'pricingImages',
      title: 'Images',
      type: 'array',
      fieldset: 'pricing',
      of: [defineArrayMember({type: 'imageWithAlt'})],
    }),
    defineField({
      name: 'seo',
      title: 'Google & social sharing',
      type: 'seo',
      description: 'How the CFD page appears in Google, the browser tab and link previews.',
      options: {collapsible: true, collapsed: true},
    }),
  ],
  preview: {prepare: () => ({title: 'CFD page'})},
})
