import {ComposeIcon} from '@sanity/icons/Compose'
import {defineField, defineType} from 'sanity'

// The /blog page around the posts. The posts themselves come from Cosmic, not from here.
export const blogPage = defineType({
  name: 'blogPage',
  title: 'Blog page',
  type: 'document',
  icon: ComposeIcon,
  description: 'The banner and headings of the blog pages. Blog posts themselves are written in Cosmic.',
  fieldsets: [
    {name: 'list', title: 'Blog list page (/blog)', options: {collapsible: true}},
    {name: 'post', title: 'Single post page', options: {collapsible: true}},
  ],
  fields: [
    defineField({name: 'bannerImage', title: 'Banner image', type: 'imageWithAlt', fieldset: 'list'}),
    defineField({name: 'heading', title: 'Text on the banner', type: 'string', fieldset: 'list'}),
    defineField({
      name: 'recentHeading',
      title: 'Heading above the other posts',
      type: 'string',
      fieldset: 'post',
      description: 'e.g. "Recent Blogs", shown beside a post.',
    }),
    defineField({
      name: 'seo',
      title: 'Google & social sharing',
      type: 'seo',
      description: 'For the blog list page (/blog). Each post uses its own title, text and cover image from Cosmic.',
      options: {collapsible: true, collapsed: true},
    }),
  ],
  preview: {prepare: () => ({title: 'Blog page'})},
})
