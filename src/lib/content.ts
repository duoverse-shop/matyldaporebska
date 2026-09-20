export function isPublished(entry: { data: { draft: boolean } }) {
  if (!entry.data.draft) {
    return true
  }

  return import.meta.env.DEV || import.meta.env.PUBLIC_INCLUDE_DRAFTS === '1'
}

export function isPreviewBuild() {
  return import.meta.env.PUBLIC_IS_PREVIEW === '1'
}

export function formatPublishedDate(date: Date) {
  return date.toLocaleDateString('pl-PL', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}
