import { getCollection, type CollectionEntry } from 'astro:content';
import { isLocale, localizePath, locales, type Locale } from '../i18n/ui';
import { postTypes, type PostType } from './post-types';

export type { PostType };
export { postTypes };

export type Post = CollectionEntry<'posts'>;

/** Locale from the post's folder, e.g. `my` for `my/articles/hip-replacement`. */
export function getPostLocale(post: Post): Locale {
  const [locale] = post.id.split('/');
  if (!isLocale(locale)) {
    throw new Error(
      `Post "${post.id}" must be in a locale folder: src/content/posts/{${locales.join(',')}}/{type}/`,
    );
  }
  return locale;
}

/** Type folder under the locale folder. Must match frontmatter `type`. */
export function getPostType(post: Post): PostType {
  const [, type] = post.id.split('/');
  if (!postTypes.includes(type as PostType)) {
    throw new Error(
      `Post "${post.id}" must be in a type folder: src/content/posts/{locale}/{${postTypes.join(',')}}/`,
    );
  }
  if (post.data.type !== type) {
    throw new Error(
      `Post "${post.id}" frontmatter type "${post.data.type}" does not match its folder "${type}"`,
    );
  }
  return post.data.type;
}

/** File name under the locale/type folders. The same name in both locales links the switcher. */
export function getPostSlug(post: Post): string {
  return post.id.split('/').slice(2).join('/');
}

export function getPostUrl(post: Post): string {
  return localizePath(getPostLocale(post), `/${getPostType(post)}/${getPostSlug(post)}/`);
}

export function getPostIndexPath(type: PostType): string {
  return `/${type}/`;
}

/** Drafts are included only in development. A published post may exist in one language. */
async function getAllPublishedPosts(): Promise<Post[]> {
  return getCollection('posts', ({ data }) => import.meta.env.DEV || !data.draft);
}

function sortByPubDateDesc(posts: Post[]): Post[] {
  return posts.sort(
    (a, b) =>
      (b.data.pubDate?.valueOf() ?? -Infinity) - (a.data.pubDate?.valueOf() ?? -Infinity) || 0,
  );
}

/** Published posts in one locale and type, newest first. Posts without a date come last. */
export async function getPublishedPosts(locale: Locale, type: PostType): Promise<Post[]> {
  const posts = (await getAllPublishedPosts()).filter(
    (post) => getPostLocale(post) === locale && getPostType(post) === type,
  );
  return sortByPubDateDesc(posts);
}

/** Published posts in one locale across every type, newest first. Posts without a date come last. */
export async function getAllPublishedPostsForLocale(locale: Locale): Promise<Post[]> {
  const posts = (await getAllPublishedPosts()).filter((post) => getPostLocale(post) === locale);
  return sortByPubDateDesc(posts);
}

/** URLs of the post in every locale where a published translation exists. */
export async function getPostAlternates(post: Post): Promise<Partial<Record<Locale, string>>> {
  const slug = getPostSlug(post);
  const type = getPostType(post);
  const translations = (await getAllPublishedPosts()).filter(
    (entry) => getPostSlug(entry) === slug && getPostType(entry) === type,
  );
  return Object.fromEntries(
    translations.map((entry) => [getPostLocale(entry), getPostUrl(entry)]),
  );
}

/** Static paths for `[slug].astro` in one locale and type. */
export async function getPostPaths(locale: Locale, type: PostType) {
  const posts = await getPublishedPosts(locale, type);
  return posts.map((post) => ({
    params: { slug: getPostSlug(post) },
    props: { post },
  }));
}
