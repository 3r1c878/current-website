import { getCollection } from 'astro:content';

export interface FeedItem {
  kind: 'Article' | 'News';
  title: string;
  description: string;
  date: Date;
  href?: string;
}

/** Drafts show up in `npm run dev` but never in a production build. */
const published = ({ data }: { data: { draft: boolean } }) => import.meta.env.DEV || !data.draft;

const newestFirst = (a: FeedItem, b: FeedItem) => b.date.valueOf() - a.date.valueOf();

/** Newest first. Projects are numbered in order of their date, so the oldest is No. 1. */
export async function getProjects() {
  const entries = await getCollection('projects', published);
  return entries
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf())
    .map((entry, i) => ({ entry, number: entries.length - i }));
}
export const getArticles = () => getCollection('writing', published);

export async function articleItems(): Promise<FeedItem[]> {
  const entries = await getArticles();
  return entries
    .map(({ id, data }): FeedItem => ({ ...data, kind: 'Article', href: `/writing/${id}` }))
    .sort(newestFirst);
}

/** Articles and news, newest first. */
export async function latestItems(): Promise<FeedItem[]> {
  const news = await getCollection('news', published);
  return [
    ...(await articleItems()),
    ...news.map(({ data }): FeedItem => ({ ...data, kind: 'News', href: data.link })),
  ].sort(newestFirst);
}
