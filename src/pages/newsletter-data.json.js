import { getCollection } from 'astro:content';
import { selectNewsletterEvents } from '../lib/newsletter-events.js';
import { selectNewsletterNews } from '../lib/newsletter-news.js';

export async function GET() {
  const events = await getCollection('events');
  const news = await getCollection('news');
  const now = Date.now();

  const upcomingEvents = selectNewsletterEvents(events, (e) => e.data.eventDate, now)
    .map(e => ({
      slug: e.id,
      title: e.data.title,
      eventDate: e.data.eventDate,
      dateOverride: e.data.dateOverride ?? null,
      location: e.data.location ?? null,
      cardDescription: e.data.cardDescription ?? e.data.description ?? '',
      image: e.data.image ?? null,
      externalUrl: e.data.externalUrl ?? null,
    }));

  const latestNews = selectNewsletterNews(news, now);

  return new Response(JSON.stringify({ events: upcomingEvents, news: latestNews }), {
    headers: { 'Content-Type': 'application/json' },
  });
}
