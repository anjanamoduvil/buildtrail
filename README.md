# BuildTrail: The Build Journey Platform 🚀

![BuildTrail Hero Interface](./frontend/public/hero.png)

## Overview

**BuildTrail** is a professional networking and portfolio platform designed specifically for student developers, engineers, and creators. 

While platforms like GitHub host your code and LinkedIn hosts your resume, BuildTrail focuses on the **"Build Journey"**. It allows students to document their projects step-by-step (milestones), share their progress with a community, and build a professional network based on actual engineering output rather than just titles.

## The Problem It Solves

Students often build incredible hardware and software projects, but they struggle to showcase *how* they built them. Resumes are too brief, and GitHub repositories are often too technical for recruiters or non-technical peers to understand at a glance. BuildTrail solves this by providing a visually stunning, narrative-driven portfolio for every project.

## Key Features

### 1. The Landing Experience 🌟
- **Animated Landing Page (`/`):** A beautiful, high-converting homepage featuring glowing background animations, two-column layout, and clear call-to-actions to draw users in.
- **LeetCode-Style Explore Feed (`/explore`):** A dense, scannable data table where users can discover projects. It features status indicators, milestone counts, domains (Software, Hardware, Robotics), and live sorting (Trending vs. Recent).

### 2. The Build Journey 🛠️
- **Project Creation (`/new-build`):** A sleek form where users can initialize a new project with a title, domain, description, and tags.
- **Interactive Timelines (`/project/[id]`):** The heart of the platform. Projects are displayed as beautiful vertical timelines. Creators can add new "Milestones" to show step-by-step progress, complete with code snippets and updates.

### 3. Professional Networking 🤝
- **LinkedIn-Style Connections (`/network`):** A dedicated hub to discover other builders. Users can send connection requests to peers.
- **Pending Requests:** A robust two-way system where users must "Accept" or "Decline" incoming connection requests.
- **Dedicated Profiles (`/profile/[id]`):** Clicking on any builder reveals their custom profile page, showcasing their stats (Streak, Total Likes, Projects), bio, and current connection status.

### 4. Stateful Mock Authentication 🔐
- **Sign In / Sign Up (`/login`):** A fully functioning mock authentication system that uses browser storage. It validates emails, creates realistic sessions, and dynamically updates the UI (like the global navbar avatar and "My Logs" filters) based on exactly who is logged in.

## Tech Stack
- **Frontend Framework:** Next.js (App Router), React
- **Styling:** Tailwind CSS (v4)
- **Icons:** Lucide React
- **Components:** Radix UI / Shadcn UI concepts
- **Animations:** CSS gradients, `mix-blend-screen`, and Tailwind `animate-in`

## Getting Started

To run the platform locally, follow these steps:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/anjanamoduvil/buildtrail.git
   cd buildtrail/frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000) (or `http://localhost:3005` depending on your active port) to see the result.

## Design Aesthetic

The platform was built with a highly modern, **dark-mode-first aesthetic (OLED Black Background)**:
- **Depth & Elevation:** Cards and panels use a deep bluish-gray (`#0a0d14`) to hover elegantly over the pure black background.
- **Glassmorphism:** Frosted glass panels and subtle borders.
- **Neon Accents:** Vibrant gradients (indigo, purple, emerald) used sparingly for avatars and highlights.
- **Data-Dense UIs:** Minimalist, tabular layouts inspired by developer tools like LeetCode and Vercel.

---
*Built for the next generation of engineers.*
