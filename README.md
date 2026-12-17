# FITTRACK – Gym Management System

A web-based Gym Management System designed to help administrators manage gym operations and allow members to access their fitness information.

## 1. Project Overview

FitTrack is a gym management web application developed using React, Vite, Supabase, and PostgreSQL. It provides tools for managing gym members, trainers, fitness classes, schedules, memberships, bookings, workout progress, and membership plans.

## 2. Live Website

https://fittrack-gym-gg3l-g6giqcymf-felinopelit4-7874.vercel.app/

## 3. Features

### Administrator Features
- Admin dashboard and database overview
- Member registration and contact management
- Trainer management (Add, Edit, Delete)
- Fitness class management
- Class schedule management
- Membership enrollment
- Booking records
- Workout progress records
- Membership plan management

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

## 4. Technologies Used

- React
- Vite
- JavaScript
- Supabase
- PostgreSQL
- CSS
- Git and GitHub
- Vercel

## 5. Installation and Setup

### Step 1: Clone the Repository

```bash
git clone https://github.com/felinopelit4-maker/fittrack-gym.git
```

### Step 2: Open the Project Folder

```bash
cd fittrack-gym
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Configure Environment Variables

Create a `.env.local` file in the project root and add:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

Replace the placeholder values with your own Supabase project URL and publishable key.

Do not upload private keys or service role keys to GitHub.

### Step 5: Run the Development Server

```bash
npm run dev
```

Open the local address displayed in your terminal, usually:

```text
http://localhost:5173
```

## 6. Supabase Database

FitTrack uses Supabase for authentication and database storage.

The project includes a `supabase/schema.sql` reference file containing reconstructed database definitions, tables, policies, functions, and triggers.

Review the SQL file carefully before using it in another database. It is a reconstructed reference, not an exact database backup.

## 7. Deployment

The application is deployed using Vercel.

Live Website:

https://fittrack-gym-gg3l-g6giqcymf-felinopelit4-7874.vercel.app/

## 8. GitHub Repository

https://github.com/felinopelit4-maker/fittrack-gym

## 9. Project Purpose

The purpose of FitTrack is to provide a centralized system for managing gym operations, organizing membership information, handling class bookings, and monitoring member workout progress.

---

**FITTRACK – Gym Management System**

Developed as an academic project.