import {orderableDocumentListDeskItem} from '@sanity/orderable-document-list'
import {CaseIcon} from '@sanity/icons/Case'
import {CogIcon} from '@sanity/icons/Cog'
import {ComposeIcon} from '@sanity/icons/Compose'
import {DocumentIcon} from '@sanity/icons/Document'
import {HomeIcon} from '@sanity/icons/Home'
import {InfoOutlineIcon} from '@sanity/icons/InfoOutline'
import {StarIcon} from '@sanity/icons/Star'
import {ThListIcon} from '@sanity/icons/ThList'
import {UsersIcon} from '@sanity/icons/Users'

// The sidebar, organised by page. Each page folder holds everything shown on that page,
// in the order it appears there.

// A document that always exists exactly once (opened, never created or deleted).
const singleton = (S, {type, id = type, title, icon}) =>
  S.listItem().title(title).id(id).icon(icon).child(S.document().schemaType(type).documentId(id).title(title))

// A folder for one page of the site.
const page = (S, {id, title, icon, items}) =>
  S.listItem().title(title).id(id).icon(icon).child(S.list().id(id).title(title).items(items))

const intro = (S, id) =>
  singleton(S, {type: 'introSection', id: 'introSection', title: 'Intro section (Humari Pehchan)', icon: InfoOutlineIcon}).id(id)

const servicesPage = (S, context, {value, title, path}) =>
  page(S, {
    id: `page-${value}`,
    title: `${title} page  (${path})`,
    icon: ThListIcon,
    items: [
      singleton(S, {type: 'serviceCategory', id: `serviceCategory-${value}`, title: 'Page heading', icon: DocumentIcon}),
      orderableDocumentListDeskItem({
        type: 'service',
        id: `orderable-service-${value}`,
        title: 'Services (drag to reorder)',
        filter: 'category == $category',
        params: {category: value},
        S,
        context,
      }),
    ],
  })

export const structure = (S, context) =>
  S.list()
    .title('Website pages')
    .items([
      page(S, {
        id: 'page-home',
        title: 'Home page  (/)',
        icon: HomeIcon,
        items: [
          singleton(S, {type: 'homePage', title: 'Page sections', icon: HomeIcon}),
          intro(S, 'home-intro'),
          orderableDocumentListDeskItem({
            type: 'teamMember',
            id: 'orderable-teamMember',
            title: 'Team members (drag to reorder)',
            icon: UsersIcon,
            S,
            context,
          }),
        ],
      }),
      page(S, {
        id: 'page-cfd',
        title: 'CFD page  (/about)',
        icon: InfoOutlineIcon,
        items: [
          singleton(S, {type: 'aboutPage', title: 'Page sections', icon: InfoOutlineIcon}),
          intro(S, 'cfd-intro'),
          orderableDocumentListDeskItem({
            type: 'benefit',
            id: 'orderable-benefit',
            title: 'Benefits (drag to reorder)',
            icon: StarIcon,
            S,
            context,
          }),
          orderableDocumentListDeskItem({
            type: 'caseStudy',
            id: 'orderable-caseStudy',
            title: 'Case studies (drag to reorder)',
            icon: CaseIcon,
            S,
            context,
          }),
        ],
      }),
      servicesPage(S, context, {value: 'btl', title: 'BTL Services', path: '/btlServices'}),
      servicesPage(S, context, {value: 'atl', title: 'ATL Services', path: '/atlServices'}),
      servicesPage(S, context, {value: 'digital', title: 'Digital Marketing', path: '/dmServices'}),
      singleton(S, {type: 'blogPage', title: 'Blog page  (/blog)', icon: ComposeIcon}),
      S.divider(),
      singleton(S, {type: 'siteSettings', title: 'Header, footer & SEO defaults', icon: CogIcon}),
    ])
