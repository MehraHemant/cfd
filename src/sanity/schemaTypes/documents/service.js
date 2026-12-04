import {orderRankField} from '@sanity/orderable-document-list'
import {DocumentIcon} from '@sanity/icons/Document'
import {defineArrayMember, defineField, defineType} from 'sanity'
import {SERVICE_CATEGORIES} from './serviceCategory'

export const service = defineType({
  name: 'service',
  title: 'Service',
  type: 'document',
  icon: DocumentIcon,
  fields: [
    defineField({
      name: 'category',
      title: 'Shown on page',
      type: 'string',
      options: {list: SERVICE_CATEGORIES, layout: 'radio', direction: 'horizontal'},
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'title', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'subtitle', type: 'string'}),
    defineField({name: 'description', type: 'text', rows: 6}),
    defineField({name: 'image', type: 'imageWithAlt'}),
    defineField({
      name: 'listItems',
      title: 'Bullet points',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
    }),
    orderRankField({type: 'service'}),
  ],
  preview: {select: {title: 'title', subtitle: 'category', media: 'image'}},
})
