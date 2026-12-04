import {CogIcon} from '@sanity/icons/Cog'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Header, footer & SEO defaults',
  type: 'document',
  icon: CogIcon,
  fieldsets: [
    {name: 'seo', title: 'Browser tab & Google', description: 'Used by every page unless the page sets its own.', options: {collapsible: true}},
    {name: 'header', title: 'Header (top of every page)', options: {collapsible: true}},
    {name: 'contact', title: 'Footer: contact details', options: {collapsible: true}},
    {name: 'social', title: 'Footer: social media icons', options: {collapsible: true}},
  ],
  fields: [
    defineField({
      name: 'siteTitle',
      title: 'Website name',
      type: 'string',
      fieldset: 'seo',
      description: 'Shown in the browser tab when a page has no title of its own.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'pageTitleSuffix',
      title: 'Added after page titles',
      type: 'string',
      fieldset: 'seo',
      description: 'e.g. "Chalti Firti Dukan" turns the About tab into "About | Chalti Firti Dukan".',
    }),
    defineField({name: 'description', title: 'Default Google description', type: 'text', rows: 3, fieldset: 'seo'}),
    defineField({
      name: 'keywords',
      title: 'Default keywords',
      type: 'array',
      fieldset: 'seo',
      of: [defineArrayMember({type: 'string'})],
      options: {layout: 'tags'},
    }),
    defineField({
      name: 'shareImage',
      title: 'Default share image',
      type: 'image',
      fieldset: 'seo',
      options: {hotspot: true},
      description: 'Used in WhatsApp/Facebook/LinkedIn previews when a page has no share image of its own. Best size 1200 × 630.',
    }),
    defineField({name: 'logo', title: 'Logo', type: 'imageWithAlt', fieldset: 'header'}),


    defineField({
      name: 'emails',
      title: 'Email addresses',
      type: 'array',
      fieldset: 'contact',
      of: [defineArrayMember({type: 'string', validation: (rule) => rule.email()})],
    }),
    defineField({
      name: 'phones',
      title: 'Phone numbers',
      type: 'array',
      fieldset: 'contact',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'phone',
          fields: [
            defineField({
              name: 'number',
              title: 'Number (for dialing)',
              type: 'string',
              description: 'International format without spaces, e.g. +918076234044',
              validation: (rule) => rule.required(),
            }),
            defineField({name: 'display', title: 'Display text', type: 'string', description: 'Leave empty to show the number as is.'}),
            defineField({
              name: 'kind',
              type: 'string',
              options: {list: ['mobile', 'landline'], layout: 'radio'},
              initialValue: 'mobile',
            }),
          ],
          preview: {select: {title: 'number', subtitle: 'kind'}},
        }),
      ],
    }),
    defineField({name: 'address', title: 'Office address', type: 'text', rows: 3, fieldset: 'contact'}),
    defineField({
      name: 'socialLinks',
      title: 'Social links',
      type: 'array',
      fieldset: 'social',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'socialLink',
          fields: [
            defineField({
              name: 'platform',
              type: 'string',
              options: {list: ['youtube', 'instagram', 'facebook'], layout: 'radio'},
              validation: (rule) => rule.required(),
            }),
            defineField({name: 'url', type: 'url', validation: (rule) => rule.required()}),
          ],
          preview: {select: {title: 'platform', subtitle: 'url'}},
        }),
      ],
    }),
  ],
  preview: {prepare: () => ({title: 'Header, footer & SEO defaults'})},
})
