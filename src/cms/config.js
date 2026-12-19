export const config = {
  local_backend: true,
  backend: {
    name: 'git-gateway',
    branch: 'main',
  },
  media_folder: "public/assets/images",
  public_folder: "/assets/images",
  collections: [
    // Newsletters
    {
      name: "newsletters",
      label: "Newsletter issues",
      label_singular: "Newsletter Issue",
      description: "New issues are started in the newsletter composer (Open the composer, in the sidebar). Existing issues can still be edited here.",
      folder: "src/content/newsletters",
      // New issues start in the composer (/admin/newsletter), confirmed working on the live site
      // 2026-09-14. Keeps one place to begin an issue, with its test-first send steps and backup.
      // Also removes newsletters from Decap's "Quick add" menu and its "make a copy" action.
      create: false,
      slug: "{{year}}-{{month}}-{{slug}}",
      extension: "md",
      format: "frontmatter",
      frontmatter_format: "yaml",
      summary: "{{subject}} · {{sendDate | date('MMM D, YYYY')}} · {{status | default('draft')}}",
      sortable_fields: [
        { field: "sendDate", label: "Issue date", default_sort: "desc" },
        { field: "subject", label: "Subject" },
        { field: "status", label: "Status" },
      ],
      view_filters: [
        // Matched with new RegExp(pattern), so anchored: an unanchored "sent" would also match
        // any future status that merely contains those letters.
        { label: "Drafts", field: "status", pattern: "^draft$" },
        { label: "Queued to send", field: "status", pattern: "^(send-test|ready-to-send|send-now|send-now-confirmed)$" },
        { label: "Waiting in Resend", field: "status", pattern: "^in-resend$" },
        { label: "Sent", field: "status", pattern: "^sent$" },
      ],
      fields: [
        // Points people at the composer, which does this with less that can go wrong. Holds no data.
        { label: "Composer", name: "composer_link", widget: "composer-link", required: false },
        { label: "Write it", name: "section_basics", widget: "section", required: false, hint: "Subject, preview text, issue date, banner, and the opening note." },
        { label: "Subject", name: "subject", widget: "string", hint: "What people see in their inbox." },
        { label: "Preview text", name: "preheader", widget: "string", required: false, hint: "The short line shown next to the subject in most inboxes." },
        { label: "Issue date", name: "sendDate", widget: "datetime", hint: "Shown on the issue and in the archive. It doesn’t schedule anything: sending happens in the Send step." },
        { label: "Banner image", name: "heroImage", widget: "image", required: false, hint: "Appears across the top of the email." },
        // Formatted text uses the shared visual editor (`rich-text`, RichTextEditor.jsx) here and in
        // every collection. Decap's own markdown widget is built on Slate in both its modes, and
        // Slate is what crashed and lost a newsletter draft. Files still store markdown.
        { label: "Opening note", name: "intro", widget: "rich-text", required: false, hint: "A note from the team at the top." },

        { label: "What’s in it", name: "section_sections", widget: "section", required: false, hint: "Pull in events and news automatically, or add your own blocks below." },
        { label: "Include upcoming events", name: "includeEvents", widget: "boolean", default: true, hint: "Pulled from the Events section of the site automatically." },
        { label: "Line above the events", name: "eventsIntro", widget: "string", required: false, hint: 'For example, "Mark your calendars:"' },

        { label: "Include latest news", name: "includeNews", widget: "boolean", default: true, hint: "The newest article from News (under Content)." },
        { label: "Line above the news", name: "newsIntro", widget: "string", required: false },

        {
          label: "Blocks",
          label_singular: "Block",
          name: "customBlocks",
          hint: "Add “Upcoming events here” or “Latest news here” to place those sections between blocks. Without them, events and news come after the blocks.",
          widget: "list",
          required: false,
          summary: "{{fields.type}}: {{fields.title}}",
          types: [
            {
              label: "Upcoming events here",
              name: "events",
              widget: "object",
              summary: "Upcoming events",
              fields: [{ label: "Type", name: "type", widget: "hidden", default: "events" }],
            },
            {
              label: "Latest news here",
              name: "news",
              widget: "object",
              summary: "Latest news",
              fields: [{ label: "Type", name: "type", widget: "hidden", default: "news" }],
            },
            {
              label: "Callout",
              name: "callout",
              widget: "object",
              fields: [
                { label: "Type", name: "type", widget: "hidden", default: "callout" },
                { label: "Title", name: "title", widget: "string" },
                { label: "Text", name: "body", widget: "rich-text" },
              ],
            },
            {
              label: "Story",
              name: "story",
              widget: "object",
              fields: [
                { label: "Type", name: "type", widget: "hidden", default: "story" },
                { label: "Title", name: "title", widget: "string" },
                { label: "Image", name: "image", widget: "image", required: false },
                { label: "Text", name: "body", widget: "rich-text" },
              ],
            },
            {
              label: "Image",
              name: "image",
              widget: "object",
              fields: [
                { label: "Type", name: "type", widget: "hidden", default: "image" },
                { label: "Image", name: "image", widget: "image" },
              ],
            },
            {
              label: "Button",
              name: "button",
              widget: "object",
              fields: [
                { label: "Type", name: "type", widget: "hidden", default: "button" },
                { label: "Title", name: "title", widget: "string" },
                { label: "Text above the button", name: "body", widget: "string", required: false },
                { label: "Button label", name: "buttonText", widget: "string" },
                { label: "Button links to", name: "buttonUrl", widget: "string" },
              ],
            },
          ],
        },

        { label: "Files and sign-off", name: "section_extras", widget: "section", required: false, hint: "Linked files, plus the closing line." },
        {
          label: "Linked files",
          label_singular: "File",
          name: "attachments",
          widget: "list",
          required: false,
          summary: "{{fields.label}}",
          hint: "Files linked from the email (PDFs, flyers, etc). They are hosted on the site and linked, not attached — Resend broadcasts can't carry attachments, and links stay out of spam filters.",
          fields: [
            { label: "Shown in the email as", name: "label", widget: "string", hint: 'For example, "March meeting minutes"' },
            { label: "File", name: "file", widget: "file" },
          ],
        },

        { label: "Closing note", name: "closing", widget: "rich-text", required: false },

        { label: "Send", name: "section_send", widget: "section", required: false, hint: "Nothing is emailed until you save, and never to the list without a test of this version first." },
        {
          label: "Last test sent",
          name: "lastTestSentAt",
          widget: "hidden",
          required: false,
        },
        // Written by push-newsletter.mjs alongside lastTestSentAt: a fingerprint of the content
        // that test was of. Declared so Decap keeps it when saving; undeclared fields are dropped.
        {
          label: "Last test content",
          name: "lastTestHash",
          widget: "hidden",
          required: false,
        },
        // Written by push-newsletter.mjs when a send or test fails or is refused, so the reason
        // reaches the editor instead of staying in a GitHub Actions log. Declared so Decap keeps them.
        { label: "Last send problem", name: "lastError", widget: "hidden", required: false },
        { label: "Last send problem at", name: "lastErrorAt", widget: "hidden", required: false },
        {
          label: "Send a test to",
          name: "testEmail",
          widget: "string",
          required: false,
          pattern: ["^$|^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$", "Must be a valid email or blank"],

        },
        {
          label: "Send",
          name: "status",
          widget: "newsletter-send",
          default: "draft",
        },
      ],
    },
    // Form
    {
      name: "signup",
      label: "Signup form",
      files: [
        {
          file: "src/content/signup/signup.json",
          label: "Signup Form Content",
          name: "signup",
          fields: [
            { label: "Signup Form Title", name: "signupFormTitle", widget: "string" },
            { label: "Signup Form Subtitle", name: "signupFormSubtitle", widget: "text", required: false },
            { label: "First Name Label", name: "signup_first_name_label", widget: "string" },
            { label: "First Name Placeholder", name: "signup_first_name_placeholder", widget: "string" },
            { label: "Last Name Label", name: "signup_last_name_label", widget: "string" },
            { label: "Last Name Placeholder", name: "signup_last_name_placeholder", widget: "string" },
            { label: "Signup Email Label", name: "signup_email_label", widget: "string" },
            { label: "Email Input Placeholder", name: "signupFormPlaceholder", widget: "string" },
            { label: "Signup School Affiliation Label", name: "signup_school_affiliation_label", widget: "string" },
            { label: "Other School/Affiliation Placeholder", name: "signup_other_school_placeholder", widget: "string", required: false },
            { label: "Signup Strengths Section Title", name: "signup_strengths_label", widget: "string" },
            { label: "Other Strengths Input Placeholder", name: "signup_strengths_other_placeholder", widget: "string", required: false },
            { label: "Updates Only Checkbox Label", name: "signup_updates_only_label", widget: "string" },
            { label: "Signup Topics Label", name: "signup_impact_focus_label", widget: "text" },
            { label: "Topics Textarea Placeholder", name: "signup_impact_focus_placeholder", widget: "string" },
            { label: "Signup Button Text", name: "signup_button_text", widget: "string" },
          ],
        },
      ],
    },
    // Pages
    {
      name: "about-us",
      label: "About us",
      folder: "src/content/aboutUs",
      create: false,
      extension: "mdx",
      format: 'frontmatter',
      frontmatter_format: 'yaml',
      fields: [
        { label: "Title", name: "title", widget: "string" },
        { label: "History Title", name: "history_title", widget: "string", required: false },
        { label: "History Content", name: "history_content", widget: "rich-text", required: false },
        { label: "Who We Are Title", name: "who_we_are_title", widget: "string", required: false },
        { label: "Who We Are Content", name: "who_we_are_content", widget: "rich-text", required: false },
      ]
    },
    {
      name: "impact-page",
      label: "Community impact",
      folder: "src/content/pages",
      create: false,
      extension: "mdx",
      format: 'frontmatter',
      frontmatter_format: 'yaml',
      fields: [
        { label: "Main Title", name: "title", widget: "string" },
        { label: "Subtitle", name: "subtitle", widget: "string", required: false },
        { label: "Achievements Title", name: "achievements_title", widget: "string", required: false },
        {
          label: "Impact Projects",
          name: "achievements",
          widget: "list",
          fields: [
            { label: "Title", name: "title", widget: "string" },
            { label: "Description", name: "description", widget: "text", required: false },
            { label: "Image", name: "image", widget: "image", required: false },
            { label: "Link Text", name: "link_text", widget: "string", required: false, default: "Learn More" },
            { label: "Link URL", name: "link_url", widget: "string", required: false, pattern: ["^https?://", "Must be a valid URL (e.g., https://example.com)"] },
            { label: "Link File (PDF)", name: "link_file", widget: "file", required: false }
          ]
        }
      ]
    },
    {
      name: "research-page",
      label: "Research",
      folder: "src/content/research",
      create: false, // Singleton-ish for now, or just one file
      extension: "mdx",
      format: 'frontmatter',
      frontmatter_format: 'yaml',
      fields: [
        { label: "Page Title", name: "title", widget: "string" },
        { label: "Page Description", name: "description", widget: "rich-text", required: false },
        {
          label: "Peer-Reviewed Research",
          name: "peer_reviewed_research",
          widget: "list",
          fields: [
            { label: "Description/Context", name: "title", widget: "string" },
            { label: "Article Title", name: "article_title", widget: "string", required: false },
            { label: "Link URL", name: "link", widget: "string", pattern: ["^https?://", "Must be a valid URL"], required: false },
            { label: "Comment/Subtext", name: "comment", widget: "text", required: false }
          ]
        },
        {
          label: "Books",
          name: "books",
          widget: "list",
          fields: [
            { label: "Book Title", name: "title", widget: "string" },
            { label: "Author", name: "author", widget: "string" },
            { label: "Link URL", name: "link", widget: "string", pattern: ["^https?://", "Must be a valid URL"], required: false },
            { label: "Comment/Subtext", name: "comment", widget: "text", required: false }
          ]
        },
        {
          label: "Online Resources",
          name: "online_resources",
          widget: "list",
          fields: [
            { label: "Resource Title", name: "title", widget: "string" },
            { label: "Link URL", name: "link", widget: "string", pattern: ["^https?://", "Must be a valid URL"] },
            { label: "Comment/Subtext", name: "comment", widget: "text", required: false }
          ]
        }
      ]
    },
    {
      name: "pages",
      label: "Homepage",
      files: [
        {
          file: "src/content/homepage/home.json",
          label: "Homepage",
          name: "home",
          fields: [
            { label: "Hero Title", name: "hero_title", widget: "string" },
            { label: "Hero Subtitle", name: "hero_subtitle", widget: "text", required: false },
            { label: "Hero Button Text", name: "hero_button_text", widget: "string" },
            { label: "Mission Title", name: "mission_title", widget: "string", required: false },
            { label: "Mission Subtitle", name: "mission_subtitle", widget: "text", required: false },
            {
              label: "Mission Items",
              name: "mission_items",
              widget: "list",
              fields: [
                { label: "Title", name: "title", widget: "string", required: false },
                { label: "Text", name: "text", widget: "text", required: false },
                { label: "Icon", name: "icon", widget: "image", required: false, media_library: { config: { multiple: false, accept: "image/svg+xml,image/png,image/gif" } } }
              ]
            },
            { label: "Events Title", name: "events_title", widget: "string", required: false },
            { label: "Events Subtitle", name: "events_subtitle", widget: "text", required: false },
            { label: "Events Section Title", name: "events_section_title", widget: "string", required: false },
            { label: "Contact Title", name: "contact_title", widget: "string", required: false },
            { label: "Contact Subtitle", name: "contact_subtitle", widget: "text", required: false },
            { label: "Contact Email", name: "contact_email", widget: "string" }
          ]
        }
      ]
    },
    // Content
    {
      name: "events",
      label: "Events",
      summary: "{{title}} · {{eventDate | date('ddd MMM D, YYYY')}}",
      sortable_fields: [
        { field: "eventDate", label: "Event date", default_sort: "desc" },
        { field: "title", label: "Title" },
      ],
      folder: "src/content/events",
      create: true,
      slug: "{{year}}-{{month}}-{{day}}-{{slug}}",
      extension: "mdx",
      format: "frontmatter",
      frontmatter_format: 'yaml',
      fields: [
        { label: "Title", name: "title", widget: "string" },
        { label: "Event Card Description", name: "cardDescription", widget: "text", required: false },
        { label: "Event Page Description", name: "description", widget: "rich-text", required: false },
        { label: "Event Date", name: "eventDate", widget: "datetime" },
        { label: "Date Override", name: "dateOverride", widget: "string", required: false, hint: "e.g., 'Various Dates'. If used, this text will be displayed instead of the event date." },
        { label: "Location", name: "location", widget: "string", required: false },
        { label: "Image", name: "image", widget: "image", required: false },
        { label: "External URL", name: "externalUrl", widget: "string", required: false, pattern: ["^https?://", "Must be a valid URL (e.g., https://example.com)"] },
      ]
    },
    {
      name: "get-involved",
      label: "Get involved",
      summary: "{{title}}",
      folder: "src/content/get-involved",
      create: true,
      slug: "{{slug}}",
      format: "frontmatter",
      frontmatter_format: 'yaml',
      fields: [
        { label: "Title", name: "title", widget: "string" }
      ]
    },
    {
      name: "leaders",
      label: "Leadership",
      summary: "{{name}} — {{title}}",
      sortable_fields: [
        { field: "order", label: "Display order", default_sort: "asc" },
        { field: "name", label: "Name" },
      ],
      folder: "src/content/leadership",
      create: true,
      slug: "{{slug}}",
      extension: "mdx",
      format: "frontmatter",
      frontmatter_format: 'yaml',
      fields: [
        { label: "Name", name: "name", widget: "string" },
        { label: "Title", name: "title", widget: "string" },
        { label: "Bio", name: "bio", widget: "rich-text", required: false },
        { label: "Image", name: "image", widget: "image", required: false },
        { label: "Display Order", name: "order", widget: "number", required: false }
      ]
    },
    {
      name: "news",
      label: "News",
      label_singular: "News article",
      description: "Coverage of ecoPTO elsewhere, such as Mercer Me. The newest one appears in the YEWsletter when News is switched on.",
      summary: "{{title}} · {{source | default('')}} · {{pubDate | date('MMM D, YYYY')}}",
      sortable_fields: [
        { field: "pubDate", label: "Date", default_sort: "desc" },
        { field: "title", label: "Title" },
      ],
      folder: "src/content/news",
      create: true,
      slug: "{{year}}-{{month}}-{{day}}-{{slug}}",
      extension: "md",
      format: "frontmatter",
      frontmatter_format: "yaml",
      fields: [
        { label: "Headline", name: "title", widget: "string" },
        { label: "Link to the article", name: "url", widget: "string", pattern: ["^https?://", "Paste the full link, starting with https://"] },
        { label: "Published by", name: "source", widget: "string", default: "Mercer Me", required: false },
        { label: "Date", name: "pubDate", widget: "datetime", date_format: "MMM D, YYYY", time_format: false, picker_utc: false },
        { label: "Short summary", name: "description", widget: "text", required: false, hint: "A sentence or two shown under the headline in the email." },
      ],
    },
    {
      name: "projects",
      label: "Projects",
      summary: "{{title}}",
      sortable_fields: [{ field: "title", label: "Title", default_sort: "asc" }],
      folder: "src/content/projects",
      create: true,
      slug: "{{slug}}",
      extension: "mdx",
      format: "frontmatter",
      frontmatter_format: 'yaml',
      fields: [
        { label: "Title", name: "title", widget: "string" },
        { label: "Goal", name: "goal", widget: "rich-text", required: false },
        { label: "Description", name: "description", widget: "rich-text", required: false },
        {
          label: "Participants",
          name: "participants",
          widget: "list",
          fields: [
            { label: "Name", name: "name", widget: "string" },
            { label: "Contact", name: "contact", widget: "string" },
          ]
        },
        { label: "Keywords", name: "keywords", widget: "list", required: false },
        { label: "Number of Members", name: "members", widget: "number", required: false }
      ]
    },
    {
      name: "transparency",
      label: "Transparency",
      summary: "{{title}} · {{pubDate | date('MMM D, YYYY')}}",
      sortable_fields: [
        { field: "pubDate", label: "Publish date", default_sort: "desc" },
        { field: "title", label: "Title" },
      ],
      folder: "src/content/transparency",
      create: true,
      slug: "{{slug}}",
      extension: "md",
      format: "frontmatter",
      frontmatter_format: 'yaml',
      fields: [
        { label: "Title", name: "title", widget: "string" },
        { label: "Subtitle", name: "subtitle", widget: "text", required: false },
        { label: "Document Link", name: "link", widget: "string", pattern: ["^https?://", "Must be a valid URL (e.g., https://example.com)"] },
        { label: "Publish Date", name: "pubDate", widget: "datetime" }
      ]
    },
    // Site Settings
    {
      name: "settings",
      label: "Global settings",
      files: [
        {
          file: "src/content/settings/global.json",
          label: "Global Site Settings",
          name: "settings",
          fields: [
            { label: "Site Name", name: "site_name", widget: "string", default: "Hopewell ecoPTO" },
            { label: "Favicon", name: "favicon", widget: "image", media_library: { config: { multiple: false, accept: "image/x-icon" } } },
            { label: "Global SVG Icon", name: "global_svg_icon", widget: "image", media_library: { config: { multiple: false, accept: "image/svg+xml" } } },
            {
              label: "Color Theme",
              name: "theme",
              widget: "select",
              options: [
                { label: "Default ecoPTO Theme (Terracotta & Red)", value: "theme-ecopto" },
                { label: "School Colors (Maroon & Gold)", value: "theme-district-maroon" },
                { label: "Summer", value: "theme-summer" },
                { label: "Fall", value: "theme-fall" },
                { label: "Winter/Spring", value: "theme-winter-spring" }
              ],
              default: "theme-district-maroon"
            },

            {
              label: "Attributions",
              name: "attributions",
              widget: "list",
              required: false,
              fields: [
                { label: "Text", name: "text", widget: "string" },
                { label: "URL", name: "url", widget: "string", required: false, pattern: ["^https?://", "Must be a valid URL (e.g., https://example.com)"] },
              ]
            },

          ]
        }
      ]
    }
  ]
};