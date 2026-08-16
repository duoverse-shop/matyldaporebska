import type { CurrencyCode, MoneyV2 } from '@shopify/hydrogen-react/storefront-api-types'
import { Money } from '@shopify/hydrogen-react'
import type { ShopifyProductOffer } from '@/lib/shopify'

type ProductOfferProperties = {
  offer: ShopifyProductOffer
}

export default function ProductOffer({ offer }: ProductOfferProperties) {
  const price: MoneyV2 = {
    amount: offer.amount,
    currencyCode: offer.currencyCode as CurrencyCode,
  }

  return (
    <a className="product-offer" href={`https://duoverse.shop/products/${offer.handle}`}>
      <span className="product-offer-kicker">W sklepie Duoverse</span>
      <span className="product-offer-title">{offer.title}</span>
      <span className="product-offer-price">
        <Money data={price} />
      </span>
    </a>
  )
}
