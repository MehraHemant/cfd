import {PlayIcon} from '@sanity/icons/Play'
import {defineField, defineType} from 'sanity'

export const videoSlide = defineType({
  name: 'videoSlide',
  title: 'Video',
  type: 'object',
  icon: PlayIcon,
  description: 'Upload an MP4 or paste a link to one. The upload wins if both are set.',
  fields: [
    defineField({name: 'file', title: 'Video file', type: 'file', options: {accept: 'video/mp4'}}),
    defineField({name: 'url', title: 'Video URL', type: 'url'}),
  ],
  validation: (rule) =>
    rule.custom((value) => (value?.file?.asset || value?.url ? true : 'Add a video file or a URL')),
  preview: {
    select: {url: 'url', file: 'file.asset.originalFilename'},
    prepare: ({url, file}) => ({title: file || url || 'Video', subtitle: 'Video slide'}),
  },
})
