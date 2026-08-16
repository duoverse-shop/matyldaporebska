import type { ShopifyHandle } from '@/lib/shopify-handles'

export type ShopifyProductOffer = {
  title: string
  handle: ShopifyHandle
  amount: string
  currencyCode: string
}

type StorefrontProductResponse = {
  data?: {
    product?: {
      title: string
      handle: string
      priceRange: {
        minVariantPrice: {
          amount: string
          currencyCode: string
        }
      }
    } | null
  }
}

export async function fetchProductOffer(handle: ShopifyHandle): Promise<ShopifyProductOffer | null> {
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
    body: JSON.stringify({
      query: `
        query ProductOffer($handle: String!) {
          product(handle: $handle) {
            title
            handle
            priceRange {
              minVariantPrice {
                amount
                currencyCode
              }
            }
          }
        }
      `,
      variables: { handle },
    }),
  })

  if (!response.ok) {
    return null
  }

  const payload = (await response.json()) as StorefrontProductResponse
  const product = payload.data?.product

  if (!product) {
    return null
  }

  return {
    title: product.title,
    handle,
    amount: product.priceRange.minVariantPrice.amount,
    currencyCode: product.priceRange.minVariantPrice.currencyCode,
  }
}
