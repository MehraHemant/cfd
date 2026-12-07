import {HomeIcon} from '@sanity/icons/Home'
import {defineArrayMember, defineField, defineType} from 'sanity'

// Sections are listed in the order they appear on the page, top to bottom.
const section = (name, title, description, collapsed = true) => ({
  name,
  title,
  description,
  options: {collapsible: true, collapsed},
})

export const homePage = defineType({
  name: 'homePage',
  title: 'Home page',
  type: 'document',
  icon: HomeIcon,
  fieldsets: [
    section('banner', '1. Banner slider', 'The big rotating images/videos at the very top.', false),
    section('feature', '3. Feature image', 'The wide image shown after the intro. (2. is the Intro section, edited separately.)'),
    section('team', '4. Team section', 'The people themselves are edited under Home page → Team members.'),
    section('services', '5. Services section', 'The four coloured cards and the images below them.'),
    section('testimonials', '6. Testimonials section', 'Quotes from clients.'),
    section('partners', '7. Partners section', 'The grid of client logos.'),
    section('contact', '8. Contact section', 'The text above the contact form.'),
  ],
  fields: [
    // 1. Banner
    defineField({
      name: 'heroSlides',
      title: 'Slides',
      type: 'array',
      fieldset: 'banner',
      description: 'Drag to reorder. Add an image, or a video (upload an MP4 or paste a link).',
      of: [defineArrayMember({type: 'imageWithAlt'}), defineArrayMember({type: 'videoSlide'})],
    }),

    // 3. Feature image
    defineField({name: 'featureImage', title: 'Image', type: 'imageWithAlt', fieldset: 'feature'}),

    // 4. Team
    defineField({name: 'teamHeading', title: 'Heading', type: 'string', fieldset: 'team'}),

    // 5. Services
    defineField({name: 'servicesHeading', title: 'Heading', type: 'string', fieldset: 'services'}),
    defineField({
      name: 'serviceCards',
      title: 'Service cards',
      type: 'array',
      fieldset: 'services',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'serviceCard',
          title: 'Service card',
          fields: [
            defineField({name: 'title', type: 'string', validation: (rule) => rule.required()}),
            defineField({name: 'description', type: 'text', rows: 3}),
            defineField({name: 'icon', type: 'image'}),
            defineField({
              name: 'link',
              title: '"Know more" button goes to',
              type: 'string',
              description: 'A page on this site, e.g. /btlServices or /about#case-study',
            }),
            defineField({
              name: 'color',
              title: 'Card colour',
              type: 'string',
              options: {list: ['blue', 'cyan', 'purple', 'amber', 'pink', 'green'], layout: 'radio', direction: 'horizontal'},
              initialValue: 'blue',
            }),
          ],
          preview: {select: {title: 'title', subtitle: 'link', media: 'icon'}},
        }),
      ],
    }),
    defineField({
      name: 'taglineImages',
      title: 'Images below the cards',
      type: 'array',
      fieldset: 'services',
      description: 'The "Expand / Explore / Experience" images.',
      of: [defineArrayMember({type: 'imageWithAlt'})],
    }),
    defineField({
      name: 'servicesBrandName',
      title: 'Brand name in the "with …" line',
      type: 'string',
      fieldset: 'services',
      description: 'Shown as "with VISTAAR MEDIA" under the images.',
    }),

    // 6. Testimonials
    defineField({name: 'testimonialHeading', title: 'Heading', type: 'string', fieldset: 'testimonials'}),
    defineField({
      name: 'testimonials',
      title: 'Testimonials',
      type: 'array',
      fieldset: 'testimonials',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'testimonial',
          title: 'Testimonial',
          fields: [
            defineField({name: 'quote', type: 'text', rows: 4, validation: (rule) => rule.required()}),
            defineField({name: 'author', title: 'Who said it', type: 'string', description: 'e.g. Avon Cycles Team'}),
            defineField({name: 'context', title: 'Campaign / context', type: 'string', description: 'e.g. (Odisha Campaign)'}),
          ],
          preview: {select: {title: 'author', subtitle: 'quote'}},
        }),
      ],
    }),

    // 7. Partners
    defineField({name: 'partnersHeading', title: 'Heading', type: 'string', fieldset: 'partners'}),
    defineField({
      name: 'partners',
      title: 'Logos',
      type: 'array',
      fieldset: 'partners',
      description: 'Drag to reorder. Drop several image files here at once to add them.',
      options: {layout: 'grid'},
      of: [defineArrayMember({type: 'imageWithAlt'})],
    }),

    // 8. Contact
    defineField({name: 'contactSectionHeading', title: 'Heading', type: 'string', fieldset: 'contact'}),
    defineField({name: 'contactHeading', title: 'First line (bold)', type: 'string', fieldset: 'contact'}),
    defineField({name: 'contactSubheading', title: 'Second line', type: 'string', fieldset: 'contact'}),

    // Google
    defineField({
      name: 'seo',
      title: 'Google & social sharing',
      type: 'seo',
      description: 'How the Home page appears in Google, the browser tab and link previews.',
      options: {collapsible: true, collapsed: true},
    }),
  ],
  preview: {prepare: () => ({title: 'Home page'})},
})
