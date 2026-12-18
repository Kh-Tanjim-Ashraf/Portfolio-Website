# Kh Tanjim Ashraf — Portfolio Website

## Short Description

A modern, responsive portfolio and content management frontend for Kh Tanjim Ashraf. It presents projects, skills, experience, education, blog posts, and contact information, with a protected dashboard for managing website content.

## Tech Stack

- React 19
- Vite 8
- React Router 7
- Tailwind CSS 4
- Axios
- ESLint

## Features

- Public portfolio pages for profile, about, contact, projects, and blog posts
- Project and blog detail pages with share and interaction components
- Skills, experience, education, and featured-project showcases
- Authentication and protected dashboard routes
- Dashboard management for profile, posts, projects, skills, experiences, education, categories, and tags
- Contact inbox and blog comment moderation
- Responsive navigation, dark/light theme support, reusable UI components, and loading states

## Setup Instructions

### Prerequisites

- Node.js
- npm
- A running backend/API (Django REST Framework) that provides the portfolio data

### Installation

```bash
git clone https://github.com/Kh-Tanjim-Ashraf/Portfolio-Website.git
cd kh-tanjim-ashraf-portfolio-frontend
npm install
```

### Environment Configuration

Create a `.env` or `.env.local` file in the project root and add the API settings required by the application. Restart the development server after changing environment variables.

### Run Locally

```bash
npm run dev
```

Open the local address printed by Vite in your browser.

### Build for Production

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

### Code Quality

```bash
npm run lint
```

## Folder Structure

```text
kh-tanjim-ashraf-portfolio-frontend/
├── public/                                 favicon.svg, icons.svg
├── src/
│   ├── api/                                axios.js
│   ├── components/
│   │   ├── blog/                           Postcard, PostFilters, LikeButton, CommentForm, CommentList, ShareBar
│   │   ├── dashboard/                      Sidebar, StatCard, DataTable, ConfirmModal, ImageUploader
│   │   ├── home/                           Hero, AboutPreview, SkillGrid, ExperienceTimeline, FeaturedProjects, LatestPosts
│   │   ├── layout/
|   |   |   ├── auth/
|   |   |   |   ├── sections/               Navbar, Footer, MobileMenu
|   |   |   |   ├── PageContainer.jsx/
|   |   |   ├── guest/
|   |   |   |   ├── sections/               Navbar, Footer, MobileMenu
|   |   |   |   ├── PageContainer.jsx/
│   │   └── ui/                             Badge, Button, Card, EmptyState, Input, Modal, Pagination, Skeleton
│   ├── context/                            AuthContext, ThemeContext
│   ├── hooks/                              useDebounce.js, usePosts.js, useVisitorId.js
│   ├── pages/
│   │   ├── public-pages/
|   |   |   ├── blog/                       Blogs, BlogDetail
|   |   |   ├── project/                    Projects, ProjectDetail
|   |   |   ├── About.jsx
|   |   |   ├── Contact.jsx
|   |   |   ├── Home.jsx
|   |   |   ├── Login.jsx
│   │   ├── dashboard-pages/
|   |   |   ├── comments/                   ModerationQueue
|   |   |   ├── education/                  EducationList, EducationForm
|   |   |   ├── experience/                 Experiences, ExperienceForm
|   |   |   ├── messages/                   ContactInbox
|   |   |   ├── post/                       Posts, PostForm
|   |   |   ├── project/                    Projects, ProjectForm
|   |   |   ├── skill/                      Skills, SkillForm
|   |   |   ├── taxonomy/
|   |   |   |   ├── category/               Categories, CategoryForm
|   |   |   |   ├── tag/                    Tags, TagForm
|   |   |   ├── Dashboard.jsx
|   |   |   ├── Profile.jsx
│   ├── routes/                             AppRoutes, ProtectedRoute
│   ├── styles/                             token.css
│   ├── utils/                              constants.js, formatDate.js, validators.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```
