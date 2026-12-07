import {orderRankField} from '@sanity/orderable-document-list'
import {CaseIcon} from '@sanity/icons/Case'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const caseStudy = defineType({
  name: 'caseStudy',
  title: 'Case study',
  type: 'document',
  icon: CaseIcon,
  fields: [
    defineField({name: 'brand', title: 'Title / brand', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'image', type: 'imageWithAlt'}),
    defineField({
      name: 'objectives',
      title: 'Highlights / objectives',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'objective',
          fields: [
            defineField({name: 'emoji', type: 'string', description: 'Optional, e.g. 🚤'}),
            defineField({name: 'title', type: 'string', description: 'Optional bold lead-in'}),
            defineField({name: 'text', type: 'text', rows: 3}),
          ],
          preview: {
            select: {emoji: 'emoji', title: 'title', text: 'text'},
            prepare: ({emoji, title, text}) => ({
              title: [emoji, title].filter(Boolean).join(' ') || text,
              subtitle: title ? text : undefined,
            }),
          },
        }),
      ],
    }),
    defineField({name: 'reach', type: 'string'}),
    defineField({name: 'location', type: 'string'}),
    defineField({name: 'duration', type: 'string'}),
    defineField({name: 'outcome', type: 'array', of: [defineArrayMember({type: 'string'})]}),
    orderRankField({type: 'caseStudy'}),
  ],
  preview: {select: {title: 'brand', subtitle: 'location', media: 'image'}},
})
