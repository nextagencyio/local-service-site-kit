import { biz, abs, telHref, type Service, type Area } from './content'

const bizId = () => abs('/#business')

export function localBusinessLd() {
  return {
    '@context': 'https://schema.org',
    '@type': biz.schemaType,
    '@id': bizId(),
    name: biz.name,
    description: biz.seo.description,
    url: abs('/'),
    telephone: biz.phone,
    email: biz.email,
    image: abs('/opengraph-image'),
    priceRange: biz.seo.priceRange,
    address: { '@type': 'PostalAddress', streetAddress: biz.address.street, addressLocality: biz.address.city, addressRegion: biz.address.region, postalCode: biz.address.postal, addressCountry: 'US' },
    geo: { '@type': 'GeoCoordinates', latitude: biz.address.lat, longitude: biz.address.lng },
    openingHoursSpecification: biz.openingHours.map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.days, opens: h.opens, closes: h.closes })),
    areaServed: biz.areas.map((a) => ({ '@type': 'City', name: a.name })),
    hasOfferCatalog: { '@type': 'OfferCatalog', name: `${biz.name} services`, itemListElement: biz.services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.title, url: abs(`/services/${s.slug}`) } })) },
    contactPoint: { '@type': 'ContactPoint', telephone: biz.phone, contactType: 'customer service', url: abs('/contact') },
  }
}

export function serviceLd(s: Service) {
  return {
    '@context': 'https://schema.org', '@type': 'Service', name: s.title, description: s.short, url: abs(`/services/${s.slug}`),
    serviceType: s.title, provider: { '@id': bizId() }, areaServed: biz.areas.map((a) => ({ '@type': 'City', name: a.name })), image: abs(s.image),
  }
}

export function areaLd(a: Area) {
  return { '@context': 'https://schema.org', '@type': 'WebPage', name: `${biz.industry} in ${a.name}`, url: abs(`/areas/${a.slug}`), about: { '@id': bizId() }, spatialCoverage: { '@type': 'City', name: a.name } }
}

export function faqLd(items: { q: string; a: string }[]) {
  return { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }
}

export function breadcrumbLd(trail: { name: string; path: string }[]) {
  return { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: trail.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name, item: abs(t.path) })) }
}

export const callHref = () => telHref(biz.phone)
