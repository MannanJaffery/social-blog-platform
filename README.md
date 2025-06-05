# Social Blog Platform

A full-stack blogging and portfolio website built with **Next.js (App Router)**, **MongoDB** and **NextAuth**. Visitors can browse posts and project galleries; registered users sign in with email and password or Google and publish posts from their own dashboard.

![Next.js](https://img.shields.io/badge/Next.js-15-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=flat-square&logo=mongodb&logoColor=white)
![NextAuth](https://img.shields.io/badge/Auth-NextAuth.js-0E374E?style=flat-square)

<p align="center"><img src="public/hero.png" alt="Home page" width="420"></p>

## Features

- **Authentication**: email and password registration (passwords hashed with `bcryptjs`) and Google sign-in, through NextAuth.js with a JWT session.
- **Posts**: create posts with a title, description, cover image URL and body; every post is stored with its author and timestamps.
- **Author dashboard**: a signed-in user sees only their own posts and has a form to publish a new one.
- **Public blog**: a list page and a detail page per post, reading from the REST API.
- **Portfolio galleries**: category pages for illustrations, websites and apps.
- **Dark and light theme**: a React context provides the toggle across the whole site.
- **Data fetching with SWR**: cached, revalidating requests on the client.

## Tech stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 15 (App Router, Route Handlers), React 19 |
| Database | MongoDB with Mongoose models (`User`, `Post`) |
| Auth | NextAuth.js (Credentials and Google providers), `bcryptjs` |
| Data fetching | SWR |
| Styling | CSS Modules |

## API

| Method | Route | Purpose |
| --- | --- | --- |
| `POST` | `/api/auth/register` | Create an account (password stored as a bcrypt hash) |
| `*` | `/api/auth/[...nextauth]` | Sign-in, sign-out and session handling |
| `GET` | `/api/posts` | List posts; filter with `?username=` |
| `POST` | `/api/posts` | Create a post |
| `GET` | `/api/posts/:id` | Fetch one post |

## Getting started

```bash
git clone https://github.com/MannanJaffery/social-blog-platform.git
cd social-blog-platform
npm install
cp .env.example .env      # then fill in the values
npm run dev               # http://localhost:3000
```

Environment variables (see [`.env.example`](.env.example)):

| Variable | Purpose |
| --- | --- |
| `MONGO` | MongoDB connection string |
| `AUTH_SECRET` | Secret used to sign NextAuth sessions |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Optional Google OAuth credentials |

## Project structure

```text
src/app/            pages and route handlers (blog, dashboard, portfolio, about, contact, api)
src/components/     navbar, footer, theme toggle, auth/session providers
src/Context/        theme context
models/             Mongoose models: User, Post
utils/db.js         MongoDB connection helper
```

## Roadmap

This was an early full-stack project. Planned improvements: edit and delete for posts, input validation on the API routes, a working contact form, and automated tests.

## Author

Built by **Mannan Jaffery**: [Portfolio](https://mannan.is-a.dev) · [LinkedIn](https://www.linkedin.com/in/mannan-jaffery) · [GitHub](https://github.com/MannanJaffery)
