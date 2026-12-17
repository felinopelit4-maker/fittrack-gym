import java.lang.reflect.Member;

import javax.print.attribute.standard.MediaSize.Other;

@@ -1,16 +1,122 @@
# React + Vite
# FITTRACK – Gym Management System

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.
A web-based Gym Management System designed to help administrators manage gym operations and allow members to access their fitness information.

Currently, two official plugins are available:
## Project Overview

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)
FitTrack is a gym management web application developed using React, Vite, and Supabase. It provides tools for managing gym members, trainers, fitness classes, schedules, memberships, bookings, workout progress, and membership plans.

## React Compiler
## Live Website

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).
https://fittrack-gym-jade.vercel.app

## Expanding the ESLint configuration
## Features

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
### Administrator Features
- Admin dashboard and database overview
- Member registration and contact management
- Trainer management (Add, Edit, Delete)
- Fitness class management
- Class schedule management
- Membership enrollment
- Booking records
- Workout progress records
- Membership plan creation

### Member Features
- Member profile
- Membership information
- Class schedule viewing
- Class booking
- My Bookings
- Workout Progress

### Other Features
- Supabase authentication
- Admin and Member roles
- Search and status filtering
- Database integration
- Responsive layout

## Technologies Used

- React
- Vite
- JavaScript
- Supabase
- PostgreSQL
- CSS
- Git and GitHub
- Vercel

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/felinopelit4-maker/fittrack-gym.git
```

### 2. Open the Project Folder

```bash
cd fittrack-gym
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the project root and add:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

Replace the placeholder values with your own Supabase project URL and publishable key.

Do not upload private keys or service role keys to GitHub.

### 5. Run the Development Server

```bash
npm run dev
```

Open the local address displayed in your terminal, usually:

http://localhost:5173

## Supabase Database

FitTrack uses Supabase for authentication and database storage.

The project includes a `supabase/schema.sql` reference file containing reconstructed database definitions, tables, policies, functions, and triggers.

Review the SQL file carefully before using it in another database. It is a reconstructed reference, not an exact database backup.

## Deployment

The application is deployed using Vercel.

Live Website: https://fittrack-gym-gg3l.vercel.app/

The project includes a `vercel.json` configuration for single-page application routing.

## GitHub Repository

https://github.com/felinopelit4-maker/fittrack-gym

## Project Purpose

The purpose of FitTrack is to provide a centralized system for managing gym operations, organizing membership information, handling class bookings, and monitoring member workout progress.

---

**FITTRACK – Gym Management System**  
Developed as an academic project.