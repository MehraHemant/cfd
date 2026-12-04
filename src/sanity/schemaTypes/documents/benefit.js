import {orderRankField} from '@sanity/orderable-document-list'
import {StarIcon} from '@sanity/icons/Star'
import {defineField, defineType} from 'sanity'

export const benefit = defineType({
  name: 'benefit',
  title: 'Benefit',
  type: 'document',
  icon: StarIcon,
  fields: [
    defineField({name: 'title', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'icon', type: 'image'}),
    defineField({name: 'description', type: 'text', rows: 3}),
    defineField({
      name: 'backgroundColor',
      title: 'Background colour',
      type: 'string',
      description: 'Hex colour, e.g. #FEF9C3',
      validation: (rule) => rule.regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/, {name: 'hex colour'}),
    }),
    orderRankField({type: 'benefit'}),
  ],
  preview: {select: {title: 'title', subtitle: 'backgroundColor', media: 'icon'}},
})
