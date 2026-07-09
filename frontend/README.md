# BuildTrail: The Build Journey Platform

## The Core Concept
**BuildTrail** is a professional networking and portfolio platform designed specifically for student developers, engineers, and creators. 

While platforms like GitHub host your code and LinkedIn hosts your resume, BuildTrail focuses on the **"Build Journey"**. It allows students to document their projects step-by-step (milestones), share their progress with a community, and build a professional network based on actual engineering output rather than just titles.

## The Problem It Solves
Students often build incredible hardware and software projects, but they struggle to showcase *how* they built them. Resumes are too brief, and GitHub repositories are often too technical for recruiters or non-technical peers to understand at a glance. BuildTrail solves this by providing a visually stunning, narrative-driven portfolio for every project.

## Key Features

### 1. The Landing Experience
- **Animated Landing Page:** A beautiful, high-converting homepage featuring glowing background animations and clear call-to-actions to draw users in.
- **LeetCode-Style Explore Feed:** A dense, scannable data table where users can discover projects. It features status indicators, milestone counts, domains (Software, Hardware, Robotics), and live sorting.

### 2. The Build Journey
- **Project Creation:** A sleek form where users can initialize a new project with a title, domain, description, and tags.
- **Interactive Timelines:** The heart of the platform. Projects are displayed as beautiful vertical timelines. Creators can add new "Milestones" to show step-by-step progress, complete with code snippets and updates.

### 3. Professional Networking
- **LinkedIn-Style Connections:** A dedicated hub to discover other builders. Users can send connection requests to peers.
- **Pending Requests:** A robust two-way system where users must "Accept" or "Decline" incoming connection requests.
- **Dedicated Profiles:** Clicking on any builder reveals their custom profile page, showcasing their stats (Streak, Total Likes, Projects), bio, and current connection status.

### 4. Stateful Mock Authentication
- **Sign In / Sign Up:** A fully functioning mock authentication system that uses browser storage. It validates emails, creates realistic sessions, and dynamically updates the UI based on exactly who is logged in.

## Running Locally

First, run the development server:

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
