import {aboutPage} from './documents/aboutPage'
import {benefit} from './documents/benefit'
import {blogPage} from './documents/blogPage'
import {caseStudy} from './documents/caseStudy'
import {homePage} from './documents/homePage'
import {introSection} from './documents/introSection'
import {service} from './documents/service'
import {serviceCategory} from './documents/serviceCategory'
import {siteSettings} from './documents/siteSettings'
import {teamMember} from './documents/teamMember'
import {seo} from './objects/seo'
import {imageWithAlt} from './objects/imageWithAlt'
import {simpleText} from './objects/simpleText'
import {taglinePart} from './objects/taglinePart'
import {videoSlide} from './objects/videoSlide'

export const schemaTypes = [
  // singletons
  siteSettings,
  homePage,
  introSection,
  aboutPage,
  blogPage,
  serviceCategory,
  // collections
  service,
  teamMember,
  benefit,
  caseStudy,
  // objects
  imageWithAlt,
  videoSlide,
  simpleText,
  taglinePart,
  seo,
]

// Documents with a fixed id that editors edit but never create or delete.
export const SINGLETON_TYPES = new Set(['siteSettings', 'homePage', 'introSection', 'aboutPage', 'blogPage', 'serviceCategory'])
