import { shopifyHandles, type ShopifyHandle } from '@/lib/shopify-handles'

export type ShopifyProductOffer = {
  title: string
  handle: ShopifyHandle
  amount: string
  currencyCode: string
  imageUrl: string | null
  imageAlt: string | null
}

type StorefrontMoney = {
  amount: string
  currencyCode: string
}

type StorefrontImage = {
  url: string
  altText: string | null
}

type StorefrontProduct = {
  title: string
  handle: string
  featuredImage: StorefrontImage | null
  priceRange: {
    minVariantPrice: StorefrontMoney
  }
}

type StorefrontProductResponse = {
  data?: {
    product?: StorefrontProduct | null
  }
}

type StorefrontCatalogResponse = {
  data?: {
    products?: {
      nodes: StorefrontProduct[]
    }
  }
}

const productFields = `
  title
  handle
  featuredImage {
    url(transform: { maxWidth: 1200 })
    altText
  }
  priceRange {
    minVariantPrice {
      amount
      currencyCode
    }
  }
`

function toOffer(product: StorefrontProduct, handle: ShopifyHandle): ShopifyProductOffer {
  return {
    title: product.title,
    handle,
    amount: product.priceRange.minVariantPrice.amount,
    currencyCode: product.priceRange.minVariantPrice.currencyCode,
    imageUrl: product.featuredImage?.url ?? null,
    imageAlt: product.featuredImage?.altText ?? product.title,
  }
}

async function storefrontQuery<T>(query: string, variables?: Record<string, unknown>): Promise<T | null> {
  const storeDomain = import.meta.env.PUBLIC_STORE_DOMAIN
  const storefrontToken = import.meta.env.PUBLIC_STOREFRONT_API_TOKEN

  if (!storeDomain || !storefrontToken) {
    return null
  }

  const response = await fetch(`https://${storeDomain}/api/2024-10/graphql.json`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': storefrontToken,
    },
    body: JSON.stringify({ query, variables }),
  })

  if (!response.ok) {
    return null
  }

  return (await response.json()) as T
}

export function formatMoney(amount: string, currencyCode: string) {
  return new Intl.NumberFormat('pl-PL', {
    style: 'currency',
    currency: currencyCode,
  }).format(Number(amount))
}

export async function fetchProductOffer(handle: ShopifyHandle): Promise<ShopifyProductOffer | null> {
  const payload = await storefrontQuery<StorefrontProductResponse>(
    `
      query ProductOffer($handle: String!) {
        product(handle: $handle) {
          ${productFields}
        }
      }
    `,
    { handle },
  )

  const product = payload?.data?.product

  if (!product) {
    return null
  }

  return toOffer(product, handle)
}

export async function fetchCatalog(): Promise<Map<ShopifyHandle, ShopifyProductOffer>> {
  const catalog = new Map<ShopifyHandle, ShopifyProductOffer>()
  const handleQuery = shopifyHandles.map((handle) => `handle:${handle}`).join(' OR ')
  const payload = await storefrontQuery<StorefrontCatalogResponse>(
    `
      query Catalog($query: String!) {
        products(first: 10, query: $query) {
          nodes {
            ${productFields}
          }
        }
      }
    `,
    { query: handleQuery },
  )

  for (const product of payload?.data?.products?.nodes ?? []) {
    if (!shopifyHandles.includes(product.handle as ShopifyHandle)) {
      continue
    }

    catalog.set(product.handle as ShopifyHandle, toOffer(product, product.handle as ShopifyHandle))
  }

  return catalog
}
