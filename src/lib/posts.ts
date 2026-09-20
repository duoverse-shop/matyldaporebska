import { getCollection, type CollectionEntry } from 'astro:content'
import { isPublished } from '@/lib/content'

export type Post = CollectionEntry<'posts'>

export function postUrl(post: Post) {
  return `/publikacje/${post.id}/`
}

export async function fetchPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', isPublished)

  return posts.sort((left, right) => right.data.publishedAt.valueOf() - left.data.publishedAt.valueOf())
}
