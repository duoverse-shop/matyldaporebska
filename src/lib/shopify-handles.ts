export const shopifyHandles = [
  'blizej',
  'gra-w-otwarcie',
  'ile-o-mnie-wiesz',
  'siedem-pytan',
  'razem',
] as const satisfies readonly [string, ...string[]]

export type ShopifyHandle = (typeof shopifyHandles)[number]
