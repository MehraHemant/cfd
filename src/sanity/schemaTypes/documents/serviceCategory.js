import {ThListIcon} from '@sanity/icons/ThList'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const SERVICE_CATEGORIES = [
  {title: 'BTL', value: 'btl'},
  {title: 'ATL', value: 'atl'},
  {title: 'Digital Marketing', value: 'digital'},
]

// One document per services page (ATL, BTL, Digital), holding the page heading.
export const serviceCategory = defineType({
  name: 'serviceCategory',
  title: 'Page heading',
  type: 'document',
  icon: ThListIcon,
  fields: [
    defineField({
      name: 'key',
      type: 'string',
      options: {list: SERVICE_CATEGORIES},
      readOnly: true,
      hidden: true,
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'title', title: 'Big heading', type: 'string', validation: (rule) => rule.required()}),
    defineField({
      name: 'tagline',
      type: 'array',
      title: 'Line under the heading',
      description: 'Split into parts; tick "Emphasized" on the parts shown large and in capitals.',
      of: [defineArrayMember({type: 'taglinePart'})],
    }),
    defineField({
      name: 'seo',
      title: 'Google & social sharing',
      type: 'seo',
      description: 'How this page appears in Google, the browser tab and link previews.',
      options: {collapsible: true, collapsed: true},
    }),
  ],
})
