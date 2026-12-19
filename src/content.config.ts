import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const pagesCollection = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    project_highlight_pdf: z.string().optional(),
    achievements_title: z.string().optional(),
    achievements: z.array(z.object({
      title: z.string().optional(),
      description: z.string().optional(),
      icon: z.string().optional(),
      image: z.string().optional(),
      link_text: z.string().optional(),
      link_url: z.preprocess(
        (val) => (val === '' ? undefined : val),
        // A full URL, or a path on this site such as /petition.
        z.union([z.string().url(), z.string().startsWith('/')]).optional()
      ),
      link_file: z.string().optional(),
    })).optional(),
    image1: z.string().optional(),
    image2: z.string().optional(),
    image3: z.string().optional(),
    image4: z.string().optional(),
    hero_title: z.string().optional(),
    hero_subtitle: z.string().optional(),
    hero_button_text: z.string().optional(),
    mission_title: z.string().optional(),
    mission_subtitle: z.string().optional(),
    mission_item_1_title: z.string().optional(),
    mission_item_1_text: z.string().optional(),
    mission_item_2_title: z.string().optional(),
    mission_item_2_text: z.string().optional(),
    mission_item_3_title: z.string().optional(),
    mission_item_3_text: z.string().optional(),
    events_title: z.string().optional(),
    events_subtitle: z.string().optional(),
    events_section_title: z.string().optional(),
    volunteer_section_title: z.string().optional(),
    contact_title: z.string().optional(),
    contact_subtitle: z.string().optional(),
    contact_email: z.string().optional(),
  }),
});

const aboutUsCollection = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/aboutUs' }),
  schema: z.object({
    title: z.string(),
    history_title: z.string().optional(),
    history_content: z.string().optional(),
    who_we_are_title: z.string().optional(),
    who_we_are_content: z.string().optional(),
  }),
});

const leadershipCollection = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/leadership' }),
  schema: z.object({
    name: z.string(),
    title: z.string(),
    bio: z.string().optional(),
    image: z.string().optional(),
    order: z.number().optional(),
  }),
});

const settingsCollection = defineCollection({
  loader: glob({ pattern: '**/[^_]*.json', generateId: ({ entry }) => entry.replace(/\.json$/, ''), base: './src/content/settings' }),
  schema: z.object({
    site_name: z.string(),
    theme: z.string(),
    favicon: z.string().optional(),
    global_svg_icon: z.string().optional(),
    attributions: z.array(z.object({
      text: z.string(),
      url: z.preprocess(
        (val) => (val === '' ? undefined : val),
        z.string().url().optional()
      ),
    })).optional(),
    signup_modal_title: z.string().optional(),
    signup_modal_subtitle: z.string().optional(),
    signup_name_label: z.string().optional(),
    signup_email_label: z.string().optional(),
    signup_school_affiliation_label: z.string().optional(),
    signup_impact_focus_label: z.string().optional(),
    signup_receive_updates_label: z.string().optional(),
    signup_active_role_label: z.string().optional(),
    signup_volunteer_roles_prompt: z.string().optional(),
    signup_no_volunteer_roles_message: z.string().optional(),
    signup_button_text: z.string().optional(),
  }),
});

const eventsCollection = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    cardDescription: z.string().optional(),
    eventDate: z.coerce.date(),
    dateOverride: z.string().optional(),
    location: z.string().optional(),
    image: z.string().nullable().optional(),
    externalUrl: z.preprocess(
      (val) => (val === '' ? undefined : val),
      z.string().url().optional()
    ),
  }),
});

const getInvolvedCollection = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/get-involved' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    icon: z.string().optional(),
  }),
});

const homepageCollection = defineCollection({
  loader: glob({ pattern: '**/[^_]*.json', generateId: ({ entry }) => entry.replace(/\.json$/, ''), base: './src/content/homepage' }),
  schema: z.object({
    hero_title: z.string().optional(),
    hero_subtitle: z.string().optional(),
    hero_button_text: z.string().optional(),
    hero_animation_file: z.string().optional(),
    mission_title: z.string().optional(),
    mission_subtitle: z.string().optional(),
    mission_items: z.array(z.object({
      title: z.string(),
      text: z.string(),
      icon: z.string().optional(),
    })).optional(),
    events_title: z.string().optional(),
    events_subtitle: z.string().optional(),
    events_section_title: z.string().optional(),
    volunteer_section_title: z.string().optional(),
    contact_title: z.string().optional(),
    contact_subtitle: z.string().optional(),
    contact_email: z.string().optional(),
  }),
});

const transparencyCollection = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/transparency' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    link: z.string().url(),
    pubDate: z.coerce.date(),
  }),
});

const newsCollection = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/news' }),
  schema: z.object({
    // Links to coverage elsewhere (e.g. Mercer Me); the newest one goes in the YEWsletter.
    title: z.string(),
    url: z.string().url(),
    source: z.string().optional(),
    description: z.string().optional(),
    pubDate: z.coerce.date(),
  }),
});

const projectsCollection = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    goal: z.string().optional(),
    description: z.string().optional(),
    participants: z.array(z.object({
      name: z.string(),
      contact: z.string(),
    })).optional(),
    keywords: z.array(z.string()).optional(),
    members: z.number().optional(),
  }),
});

const researchCollection = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/research' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    peer_reviewed_research: z.array(z.object({
      title: z.string(),
      article_title: z.string().optional(),
      link: z.preprocess(
        (val) => (val === '' ? undefined : val),
        z.string().url().optional()
      ),
      comment: z.string().optional(),
    })).optional(),
    books: z.array(z.object({
      title: z.string(),
      author: z.string(),
      link: z.preprocess(
        (val) => (val === '' ? undefined : val),
        z.string().url().optional()
      ),
      comment: z.string().optional(),
    })).optional(),
    online_resources: z.array(z.object({
      title: z.string(),
      link: z.string().url(),
      comment: z.string().optional(),
    })).optional(),
  }),
});

const newslettersCollection = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/newsletters' }),
  schema: z.object({
    subject: z.string(),
    preheader: z.string().optional(),
    sendDate: z.coerce.date(),
    heroImage: z.string().optional(),
    intro: z.string().optional(),
    includeEvents: z.boolean().default(true),
    eventsIntro: z.string().optional(),
    includeNews: z.boolean().default(true),
    newsIntro: z.string().optional(),
    customBlocks: z.array(z.object({
      // 'events' and 'news' carry no content: they mark where those sections go.
      type: z.enum(['callout', 'story', 'image', 'button', 'events', 'news']),
      title: z.string().optional(),
      body: z.string().optional(),
      image: z.string().optional(),
      buttonText: z.string().optional(),
      buttonUrl: z.string().optional(),
    })).optional(),
    attachments: z.array(z.object({
      label: z.string(),
      file: z.string(),
    })).optional(),
    closing: z.string().optional(),
    testEmail: z.string().optional(),
    status: z.enum(['draft', 'ready-to-send', 'send-test', 'send-now', 'in-resend', 'sent']).default('draft'),
    confirmSend: z.boolean().default(false),
    // Written by scripts/push-newsletter.mjs, not by hand.
    resendBroadcastId: z.string().optional(),
  }),
});

export const collections = {
  pages: pagesCollection,
  newsletters: newslettersCollection,
  aboutUs: aboutUsCollection,
  homepage: homepageCollection,
  leadership: leadershipCollection,
  settings: settingsCollection,
  events: eventsCollection,
  'get-involved': getInvolvedCollection,
  signup: defineCollection({
    loader: glob({ pattern: '*.json', base: './src/content/signup', generateId: ({ entry }) => entry.replace(/\.json$/, '') }),
    schema: z.object({}).passthrough(),
  }),
  news: newsCollection,
  transparency: transparencyCollection,
  projects: projectsCollection,
  research: researchCollection, // Added research collection
};