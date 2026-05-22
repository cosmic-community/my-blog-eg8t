# My Blog

![App Preview](https://imgix.cosmicjs.com/1828edc0-55f5-11f1-aea4-2d448d322747-autopilot-photo-1488646953014-85cb44e25828-1779464658576.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A modern, beautiful blog built with Next.js 16 and Cosmic CMS.

## Features
- 📝 Dynamic blog posts with rich content
- 👤 Author profiles
- 🏷️ Category filtering
- 🎨 Modern responsive design
- ⚡ Server-side rendering
- 🖼️ Optimized images via imgix

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a107990f2c683f5f2b2bd97&clone_repository=6a107a6bf2c683f5f2b2bdc3)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a blog with posts (including featured images, content, and tags), authors, and categories.
>
> User instructions: A blog with posts, authors, and categories"

### Code Generation Prompt

> Build a Next.js application for a creative portfolio called "My Blog". The content is managed in Cosmic CMS with the following object types: authors, categories, posts. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
>
> User instructions: A blog with posts, authors, and categories

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used
- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Cosmic SDK

## Getting Started

### Prerequisites
- Bun installed
- Cosmic account with bucket configured

### Installation
```bash
bun install
bun run dev
```

## Cosmic SDK Examples

```typescript
// Fetch all posts
const { objects } = await cosmic.objects
  .find({ type: 'posts' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

## Cosmic CMS Integration
This app integrates with Cosmic CMS to deliver content for posts, authors, and categories.

## Deployment Options
- Vercel (recommended)
- Netlify

<!-- README_END -->