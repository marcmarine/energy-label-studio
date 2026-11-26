import { REGULATIONS } from './constants'
import type { ProductName } from './types'
import { getTemplateFromPath } from './utils'

const SITE_URL = 'https://studio.label.energy'
const SITE_NAME = 'Studio — Energy Label'

export interface PageMeta {
  title: string
  description: string
  path: string
  image: string
  imageAlt: string
  noindex?: boolean
}

const PRODUCT_META: Record<
  ProductName,
  { name: string; item: string; example: string; hasUkLabel: boolean }
> = {
  smartphones: {
    name: 'Smartphone & Tablet',
    item: 'smartphones',
    example: 'battery endurance, drop reliability, repairability and IP rating',
    // Only Northern Ireland applies it, with the EU label
    hasUkLabel: false
  },
  'refrigerating-appliances': {
    name: 'Fridge & Freezer',
    item: 'fridges',
    example: 'annual consumption, compartment volumes and noise class',
    hasUkLabel: true
  }
}

const HOME_META: PageMeta = {
  title: 'EU Energy Label Generator for Smartphones & Fridges | Studio',
  description:
    'Create EU-compliant energy labels for smartphones, tablets, fridges and freezers, with UK versions for fridges and freezers. Download them as SVG or PNG.',
  path: '/',
  image: '/og/default.png',
  imageAlt:
    'Example EU energy labels for smartphones and EU and UK ones for fridges'
}

export function getPageMeta(path: string): PageMeta {
  if (path.startsWith('/settings')) {
    return { ...HOME_META, title: 'Settings | Studio', path, noindex: true }
  }

  const product = getTemplateFromPath(path)
  if (!product) return HOME_META

  const { name, item, example, hasUkLabel } = PRODUCT_META[product]
  const { regulationNumber } = REGULATIONS[product]

  return {
    title: `${name} Energy Label Generator — EU ${regulationNumber}${hasUkLabel ? ' & UK' : ''} | Studio`,
    description: `Create the ${name.toLowerCase()} energy label required by Regulation (EU) ${regulationNumber}${hasUkLabel ? ', in its EU and UK versions' : ''}: ${example}. Download as SVG or PNG.`,
    path: `/${product}`,
    image: `/og/${product}.png`,
    imageAlt: `Example ${hasUkLabel ? 'EU and UK' : 'EU'} energy labels for ${item}`
  }
}

type HeadElement = { type: string; props: Record<string, string> }

export function getHeadElements(meta: PageMeta): HeadElement[] {
  const url = `${SITE_URL}${meta.path}`
  const image = `${SITE_URL}${meta.image}`
  const metaTag = (key: 'name' | 'property', value: string, content: string) =>
    ({ type: 'meta', props: { [key]: value, content } }) as HeadElement

  if (meta.noindex) return [metaTag('name', 'robots', 'noindex')]

  return [
    metaTag('name', 'description', meta.description),
    { type: 'link', props: { rel: 'canonical', href: url } },
    metaTag('property', 'og:type', 'website'),
    metaTag('property', 'og:site_name', SITE_NAME),
    metaTag('property', 'og:title', meta.title),
    metaTag('property', 'og:description', meta.description),
    metaTag('property', 'og:url', url),
    metaTag('property', 'og:image', image),
    metaTag('property', 'og:image:width', '1200'),
    metaTag('property', 'og:image:height', '630'),
    metaTag('property', 'og:image:alt', meta.imageAlt),
    metaTag('name', 'twitter:card', 'summary_large_image')
  ]
}
