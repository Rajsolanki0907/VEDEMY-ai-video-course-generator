<div align="center">

# 🎓 VEDEMY – AI Video Course Generator

### Transform Any Topic into an AI-Powered Educational Video Course

![Next.js](https://img.shields.io/badge/Next.js-15-black)
![React](https://img.shields.io/badge/React-19-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.0-38BDF8)
![Gemini AI](https://img.shields.io/badge/Google-Gemini-blue)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Neon-green)
![Azure](https://img.shields.io/badge/Azure-BlobStorage-blue)
![Remotion](https://img.shields.io/badge/Remotion-Video-red)

Generate complete educational video courses with AI—from course structure to animated slides and narration—all from a single prompt.

</div>

---

# 📖 Overview

VEDEMY is an AI-powered SaaS platform that automates educational course creation.

Users simply provide a course topic, and the application automatically generates:

- 📚 Course Structure
- 📖 Chapters
- 🎯 Lessons
- 🎨 Animated HTML Slides
- 🎙 AI Narration
- 🔊 AI Voice Audio
- 🎥 Interactive Video Preview

Instead of spending hours creating educational content manually, VEDEMY produces a complete course within minutes.

---

# 🚀 Features

## 🤖 AI Course Generation

Generate a complete course from a single prompt.

Example:

```
Learn Java Spring Boot
```

VEDEMY automatically generates:

- Course Name
- Description
- Difficulty Level
- Chapters
- Lesson Topics

---

## 📚 Chapter Generation

Each course contains structured chapters.

Example

```
Chapter 1
Introduction

Chapter 2
Spring Boot Basics

Chapter 3
REST APIs
```

---

## 🎨 AI Slide Generator

Every chapter is converted into beautiful educational slides.

Each slide contains:

- Professional Layout
- TailwindCSS Styling
- Animated Reveal Sections
- Responsive Design

---

## 🎙 AI Narration

AI automatically creates teaching-style narration.

Example

```
Welcome to Spring Boot.

In this lesson we'll understand dependency injection...

...
```

---

## 🔊 Text To Speech

Narration is converted into MP3 audio using AI.

Audio files are stored securely in Azure Blob Storage.

---

## 🎥 Video Preview

Slides and audio are synchronized using Remotion to generate an interactive course preview.

---

## 👤 Authentication

Secure login using Clerk.

Supports:

- Google Login
- Email Login

---

## 💳 Subscription System

Free Users

- Limited Course Generation

Premium Users

- Unlimited Courses

---

## ☁ Cloud Storage

Generated audio files are stored in Azure Blob Storage.

---

## 📊 Dashboard

Users can

- Create Courses
- View Courses
- Continue Learning
- Preview Videos

---

# 🛠 Tech Stack

## Frontend

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- ShadCN UI

---

## Backend

- Next.js API Routes

---

## AI

- Google Gemini API
- Gemini 2.5 Flash
- Gemini Fallback Models

---

## Database

- PostgreSQL
- Neon Database

---

## ORM

- Drizzle ORM

---

## Authentication

- Clerk Authentication

---

## Cloud Storage

- Azure Blob Storage

---

## Video Rendering

- Remotion

---

## Deployment

- Vercel

---

# 🏗 System Architecture

```
                 User

                  │

                  ▼

          Next.js Frontend

                  │

                  ▼

        Course Generation API

                  │

                  ▼

          Google Gemini API

                  │

                  ▼

        AI Course Structure

                  │

                  ▼

         Chapter Generation

                  │

                  ▼

        AI Slide Generation

                  │

                  ▼

      Narration Generation

                  │

                  ▼

          Text-To-Speech

                  │

                  ▼

      Azure Blob Storage

                  │

                  ▼

      Remotion Video Player

                  │

                  ▼

         Course Preview
```

---

# ⚙ Workflow

### Step 1

User enters a course topic.

Example

```
Learn Tailwind CSS
```

---

### Step 2

Google Gemini generates

- Course Structure
- Chapters
- Lessons

---

### Step 3

Each chapter is sent to AI again.

AI generates

- HTML Slides
- Narration
- Reveal Animation Data

---

### Step 4

Narration is converted into MP3 using Text-To-Speech.

---

### Step 5

MP3 files are uploaded to Azure Blob Storage.

---

### Step 6

Slides and audio are synchronized using Remotion.

---

### Step 7

User watches the generated course.

---

# 📂 Folder Structure

```
app
│
├── api
│   ├── course
│   ├── generate-course-layout
│   ├── generate-video-content
│   └── user
│
├── (routes)
│   ├── dashboard
│   ├── create-course
│   ├── course
│   └── pricing
│
├── _components
│
config
│   ├── db.ts
│   ├── gemini.ts
│   └── schema.ts
│
data
│   └── Prompt.ts
│
public
│
types
```

---

# 📸 Screenshots

## 🏠 Home Page

![Home](docs/home.png)

---

## ✨ Generate Course

![Generate Course](docs/create-course.png)

---

## 📚 Dashboard

![Dashboard](docs/dashboard.png)

---



---

## 🎥 Video Preview

![Video Preview](docs/video-player.png)

---

## 💳 Pricing Page

![Pricing](docs/pricing.png)

---

# 🔑 Environment Variables

Create a `.env.local`

```env
DATABASE_URL=

GEMINI_API_KEY=

CLERK_SECRET_KEY=

NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=

NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in

NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up

AZURE_STORAGE_CONNECTION_STRING=

AZURE_STORAGE_CONTAINER_NAME=
```

---

# 🚀 Installation

Clone Repository

```bash
git clone https://github.com/Rajsolanki0907/VEDEMY-ai-video-course-generator.git
```

Move into project

```bash
cd VEDEMY-ai-video-course-generator
```

Install dependencies

```bash
npm install
```

Run development server

```bash
npm run dev
```

Open

```
http://localhost:3000
```

---

# 🎯 Future Improvements

- AI Quiz Generation
- Course Completion Certificate
- PDF Notes Generator
- Multi-language Courses
- AI Voice Selection
- Student Progress Tracking
- Instructor Dashboard
- Analytics Dashboard
- Video Export
- Course Sharing

---

# 📌 Challenges Solved

- AI JSON Parsing
- Dynamic HTML Slide Generation
- Audio Synchronization
- Azure Blob Storage Integration
- Google Gemini Rate Limit Handling
- Duplicate Slide Prevention
- Authentication & Authorization
- Cloud File Storage
- Video Timeline Synchronization
- Subscription-based Access Control

---

# 📈 Learning Outcomes

This project strengthened my understanding of:

- Full-Stack Development
- AI Integration
- Prompt Engineering
- REST API Development
- Database Design
- Cloud Storage
- Authentication
- Video Rendering
- System Design
- SaaS Application Development

---

# 👨‍💻 Author

**Raj Solanki**

📧 Email: rajsolanki0907@gmail.com

💼 LinkedIn: https://www.linkedin.com/in/rajsolanki09/

🐙 GitHub: https://github.com/Rajsolanki0907

---

# ⭐ Show Your Support

If you found this project helpful, please consider giving it a ⭐ on GitHub.

It motivates me to build more AI-powered applications.

---

## 📜 License

This project is licensed under the MIT License.
