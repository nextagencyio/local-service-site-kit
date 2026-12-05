import business from '@/content/business.json'

export type Service = (typeof business.services)[number]
export type Area = (typeof business.areas)[number]
export type Business = typeof business

export const biz: Business = business
export const siteUrl = (process.env.SITE_URL || 'http://localhost:3250').replace(/\/$/, '')
export const abs = (path: string) => `${siteUrl}${path}`
export const telHref = (p: string) => `tel:+1${p.replace(/\D/g, '')}`
export const getService = (slug: string) => biz.services.find((s) => s.slug === slug)
export const getArea = (slug: string) => biz.areas.find((a) => a.slug === slug)
export const allFaqs = () => [...biz.faqs]
export const addressLine = () => `${biz.address.street}, ${biz.address.city}, ${biz.address.region} ${biz.address.postal}`
