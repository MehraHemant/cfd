import {defineArrayMember, defineField, defineType} from 'sanity'

// "Google & social sharing" block, added to every page. Empty fields fall back to
// the defaults in "Header, footer & SEO defaults".
export const seo = defineType({
  name: 'seo',
  title: 'Google & social sharing',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      description: 'Shown in the browser tab and as the blue link in Google.',
      validation: (rule) => rule.max(70).warning('Google shows about 60 characters'),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      description: 'The grey text under the link in Google, and the text on WhatsApp/Facebook/LinkedIn previews.',
      validation: (rule) => rule.max(170).warning('Google shows about 155 characters'),
    }),
    defineField({
      name: 'keywords',
      title: 'Keywords',
      type: 'array',
      description: 'Type a keyword and press Enter.',
      of: [defineArrayMember({type: 'string'})],
      options: {layout: 'tags'},
    }),
    defineField({
      name: 'image',
      title: 'Share image',
      type: 'image',
      options: {hotspot: true},
      description: 'Shown when the page is shared on WhatsApp, Facebook, LinkedIn or X. Best size 1200 × 630.',
    }),
    defineField({
      name: 'noIndex',
      title: 'Hide this page from Google',
      type: 'boolean',
      initialValue: false,
    }),
  ],
})
