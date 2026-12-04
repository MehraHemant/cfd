import {InfoOutlineIcon} from '@sanity/icons/InfoOutline'
import {defineField, defineType} from 'sanity'

// The "Humari Pehchan" block. Shown on both the Home page (under the banner) and the CFD page (at the top).
export const introSection = defineType({
  name: 'introSection',
  title: 'Intro section (Humari Pehchan)',
  type: 'document',
  icon: InfoOutlineIcon,
  description: 'Shown on the Home page under the banner, and at the top of the CFD page.',
  fields: [
    defineField({name: 'heading', title: 'Heading', type: 'string', description: 'e.g. "Humari Pehchan"'}),
    defineField({name: 'text', title: 'About us paragraph', type: 'text', rows: 5}),
    defineField({name: 'highlight', title: 'Highlighted line (bold italic, after the paragraph)', type: 'string'}),
    defineField({name: 'headline', title: 'Big headline', type: 'string', description: 'e.g. "Introducing Store on Wheels"'}),
    defineField({name: 'subheadline', title: 'Line under the headline', type: 'string'}),
    defineField({name: 'welcome', title: 'Welcome line (bold italic)', type: 'string'}),
    defineField({
      name: 'description',
      title: 'Closing paragraph',
      type: 'simpleText',
      description: 'Select words and press Ctrl+B to make them bold.',
    }),
  ],
  preview: {prepare: () => ({title: 'Intro section (Humari Pehchan)'})},
})
