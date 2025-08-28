# Polly - Polling App

A modern polling application built with Next.js 15, TypeScript, and Tailwind CSS.

## Features

- **Create Polls**: Build custom polls with multiple options
- **Vote & Participate**: Easy voting interface
- **Browse Polls**: Discover community polls
- **User Authentication**: Login and signup system
- **Dashboard**: Personal dashboard to manage polls

## Project Structure

```
polly/
├── app/                          # Next.js App Router
│   ├── auth/                     # Authentication pages
│   │   ├── login/
│   │   └── signup/
│   ├── dashboard/                # User dashboard
│   ├── polls/                    # Poll-related pages
│   │   ├── create/               # Create new poll
│   │   └── [id]/                 # Individual poll view
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Home page
├── components/                   # Reusable components
│   ├── auth/                     # Authentication components
│   ├── polls/                    # Poll-specific components
│   └── ui/                       # Base UI components
└── lib/                          # Utility functions
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000)

## Pages

- `/` - Home page
- `/auth/login` - Login page
- `/auth/signup` - Signup page
- `/dashboard` - User dashboard
- `/polls` - Browse polls
- `/polls/create` - Create poll
- `/polls/[id]` - View individual poll

## Tech Stack

- Next.js 15
- TypeScript
- Tailwind CSS
- Shadcn UI
- Radix UI
- Lucide React
