// GROQ queries for every piece of site content. Images keep their crop/hotspot so
// imageUrl() can apply them; `asset->` adds the asset's url for videos and files.

const image = `{..., asset->{_id, url}}`;
// Same, plus a tiny blurred preview (LQIP) shown while large images load.
const imageLqip = `{..., asset->{_id, url, metadata{lqip}}}`;

export const settingsQuery = `*[_id == "siteSettings"][0]{
  ...,
  logo${image}
}`;

export const homePageQuery = `{
  "page": *[_id == "homePage"][0]{
    ...,
    heroSlides[]{
      _key, _type, alt, crop, hotspot,
      asset->{_id, url, metadata{lqip}},
      url,
      "fileUrl": file.asset->url
    },
    featureImage${imageLqip},
    serviceCards[]{..., icon${image}},
    taglineImages[]${image},
    partners[]${image}
  },
  "team": *[_type == "teamMember"] | order(orderRank){_id, name, role, description, image${imageLqip}}
}`;

export const aboutPageQuery = `{
  "page": *[_id == "aboutPage"][0]{
    ...,
    storeSlides[]${imageLqip},
    pricingImages[]${imageLqip}
  },
  "benefits": *[_type == "benefit"] | order(orderRank){_id, title, description, backgroundColor, icon${image}},
  "caseStudies": *[_type == "caseStudy"] | order(orderRank){
    _id, brand, objectives, reach, location, duration, outcome, image${imageLqip}
  }
}`;

export const servicesPageQuery = `{
  "category": *[_id == "serviceCategory-" + $category][0],
  "services": *[_type == "service" && category == $category] | order(orderRank){
    _id, title, subtitle, description, listItems, image${imageLqip}
  }
}`;

export const blogPageQuery = `*[_id == "blogPage"][0]{..., bannerImage${imageLqip}}`;

// "Humari Pehchan" intro, shown on the Home and CFD pages.
export const introQuery = `*[_id == "introSection"][0]`;
