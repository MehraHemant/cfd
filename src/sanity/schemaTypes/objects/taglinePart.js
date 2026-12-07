import {defineField, defineType} from 'sanity'

export const taglinePart = defineType({
  name: 'taglinePart',
  title: 'Tagline part',
  type: 'object',
  fields: [
    defineField({name: 'text', type: 'string', validation: (rule) => rule.required()}),
    defineField({
      name: 'emphasized',
      title: 'Emphasized (large uppercase)',
      type: 'boolean',
      initialValue: false,
    }),
  ],
  preview: {
    select: {title: 'text', emphasized: 'emphasized'},
    prepare: ({title, emphasized}) => ({title, subtitle: emphasized ? 'Emphasized' : 'Normal'}),
  },
})
