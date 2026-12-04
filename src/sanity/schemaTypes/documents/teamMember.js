import {orderRankField} from '@sanity/orderable-document-list'
import {UsersIcon} from '@sanity/icons/Users'
import {defineField, defineType} from 'sanity'

export const teamMember = defineType({
  name: 'teamMember',
  title: 'Team member',
  type: 'document',
  icon: UsersIcon,
  fields: [
    defineField({
      name: 'name',
      type: 'string',
      description: 'Shown as the card title, e.g. "Abhishek - COO".',
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'role', title: 'Subtitle', type: 'string'}),
    defineField({name: 'image', type: 'imageWithAlt'}),
    defineField({name: 'description', type: 'text', rows: 5}),
    orderRankField({type: 'teamMember'}),
  ],
  preview: {select: {title: 'name', subtitle: 'role', media: 'image'}},
})
