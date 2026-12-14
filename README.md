# Vote 4 Kids
![App Preview](https://imgix.cosmicjs.com/862a9f10-f75f-11f1-a249-5940366a9223-autopilot-photo-1503676260728-1c00da094a0b-1797212506996.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A modern, responsive nonprofit website for Vote 4 Kids, powered by [Cosmic](https://www.cosmicjs.com). It features a founder's message, a list of causes, and individual cause pages for collecting donations.

## Features
- Home page with hero, mission statement, founder message, and featured causes
- Causes listing and detail pages with category, summary, and description
- Fundraising progress bars (goal vs. amount raised)
- Donate buttons linking to each cause's donation link
- Brand colors in order: green, purple, yellow, blue
- Site settings (name, tagline, contact email, donation note) managed in Cosmic
- Server-side data fetching with draft preview support
- Fully typed with TypeScript (strict mode)

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6b1f4930ba8e1b27ddf1e4cc&clone_repository=6b1f4b6eba8e1b27ddf1e6b5)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for: Create a website called "Vote 4 Kids" which is a non profit for specific causes. Web pages include home, and list of causes, and individual cause pages for the purpose of collecting donations. The colors are green, purple, yellow, and blue, in that order. The home page will have a message from Kate Spiro the founder that includes the purpose of Vote 4 Kids which is to support awareness for important causes such as helping at risk kids and animals."

### Code Generation Prompt

> Build a Next.js application for a company website called "Create website called". The content is managed in Cosmic CMS with the following object types: home-page, causes, site-settings. Create a beautiful, modern, responsive design with a homepage and pages for each content type. User instructions: A nonprofit/charity website built from the existing content: a Home Page (headline, subheadline, hero image, mission statement, founder message and photo, featured causes), a Causes listing and detail pages (summary, description, image, category), and Site Settings. IMPORTANT: make sure every file that is imported exists, including app/globals.css with the Tailwind directives imported by app/layout.tsx.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used
- [Next.js 16](https://nextjs.org) (App Router, Server Components)
- React 19
- TypeScript (strict)
- Tailwind CSS
- [Cosmic](https://www.cosmicjs.com/docs) headless CMS with `@cosmicjs/sdk`

## Getting Started

### Prerequisites
- [Bun](https://bun.sh) installed
- A Cosmic bucket with the `home-page`, `causes`, and `site-settings` object types

### Installation
```bash
bun install
```
Set these environment variables in your environment:
```
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```
Then run:
```bash
bun run dev
```

## Cosmic SDK Examples
```typescript
// Fetch all causes with their connected data
const { objects } = await cosmic.objects
  .find({ type: 'causes' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

```typescript
// Fetch a single cause by slug
const { object } = await cosmic.objects
  .findOne({ type: 'causes', slug: 'my-cause' })
  .depth(1)
```

## Cosmic CMS Integration
- **Home Page** (`home-page`): hero content, mission, founder message, and featured causes (object relationship, fetched with `depth(1)`)
- **Causes** (`causes`): listing and detail pages, with progress and donation links
- **Site Settings** (`site-settings`): site name, tagline, contact email, and donation note

See the [Cosmic docs](https://www.cosmicjs.com/docs) for more.

## Deployment Options
- **Vercel**: import the repository and set `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, and `COSMIC_WRITE_KEY` in the project's environment variables.
- **Netlify**: use the Next.js runtime and set the same environment variables in the site dashboard.
<!-- README_END -->