/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly PUBLIC_STORE_DOMAIN: string
  readonly PUBLIC_STOREFRONT_API_TOKEN: string
  readonly PUBLIC_IS_PREVIEW: string
  readonly PUBLIC_INCLUDE_DRAFTS: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
