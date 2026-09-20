import { gameOrder, productMarketing, type ProductMarketing } from '@/lib/products'
import type { ShopifyHandle } from '@/lib/shopify-handles'
import { fetchCatalog, formatMoney, type ShopifyProductOffer } from '@/lib/shopify'
import { shopProductUrl } from '@/lib/site'

export type GameListing = {
  handle: ShopifyHandle
  marketing: ProductMarketing
  title: string
  priceLabel: string | null
  pageUrl: string
  cartUrl: string
}

function toListing(handle: ShopifyHandle, marketing: ProductMarketing, offer?: ShopifyProductOffer) {
  return {
    handle,
    marketing,
    title: offer?.title ?? marketing.name,
    priceLabel: offer ? formatMoney(offer.amount, offer.currencyCode) : null,
    pageUrl: `/gry-relacyjne/${handle}/`,
    cartUrl: shopProductUrl(handle),
  }
}

/** Games in the order the design presents them, with title and price from Shopify. */
export async function fetchGameListings(): Promise<GameListing[]> {
  const catalog = await fetchCatalog()

  return gameOrder.flatMap((handle) => {
    const marketing = productMarketing[handle]

    return marketing ? [toListing(handle, marketing, catalog.get(handle))] : []
  })
}
