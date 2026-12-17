
# FITTRACK GYM MANAGEMENT SYSTEM
# DATA DICTIONARY

## 1. Introduction

This document describes the database tables, columns, data types, and purposes of the FitTrack Gym Management System.

The information is based on the actual column metadata retrieved from the Supabase PostgreSQL database.

## 2. Profiles Table

**Purpose:** Stores user profile information and account roles.

| Column | Data Type | Nullable | Description |
|---|---|---|---|
| id | uuid | No | User profile identifier and primary key. |
| full_name | character varying | No | Full name of the user. |
| email | character varying | No | User email address. |
| role | USER-DEFINED | No | User role, such as admin or member. |
| contact_number | character varying | Yes | User contact number. |
| created_at | timestamp with time zone | Yes | Date and time the profile was created. |

## 3. Members Table

**Purpose:** Stores gym member information linked to user profiles.

| Column | Data Type | Nullable | Description |
|---|---|---|---|
| id | integer | No | Member identifier and primary key. |
| profile_id | uuid | No | References the member's profile. |
| join_date | date | No | Date the member joined the gym. |
| status | character varying | No | Current member status. |

## 4. Trainers Table

**Purpose:** Stores information about gym trainers.

| Column | Data Type | Nullable | Description |
|---|---|---|---|
| id | integer | No | Trainer identifier and primary key. |
| full_name | character varying | No | Full name of the trainer. |
| email | character varying | Yes | Trainer email address. |
| contact_number | character varying | Yes | Trainer contact number. |
| specialization | character varying | Yes | Trainer's area of specialization. |
| created_at | timestamp with time zone | Yes | Date and time the trainer record was created. |

## 5. Membership Plans Table

**Purpose:** Stores available gym membership plans.

| Column | Data Type | Nullable | Description |
|---|---|---|---|
| id | integer | No | Membership plan identifier and primary key. |
| plan_name | character varying | No | Name of the membership plan. |
| duration_days | integer | No | Duration of the plan in days. |
| price | numeric | No | Price of the membership plan. |

## 6. Memberships Table

**Purpose:** Records memberships enrolled by gym members.

| Column | Data Type | Nullable | Description |
|---|---|---|---|
| id | integer | No | Membership identifier and primary key. |
| member_id | integer | No | References the member. |
| plan_id | integer | No | References the membership plan. |
| start_date | date | No | Membership starting date. |
| end_date | date | No | Membership expiration date. |
| status | USER-DEFINED | No | Current membership status. |
| created_at | timestamp with time zone | Yes | Date and time the membership was created. |

## 7. Fitness Classes Table

**Purpose:** Stores fitness class information.

| Column | Data Type | Nullable | Description |
|---|---|---|---|
| id | integer | No | Fitness class identifier and primary key. |
| class_name | character varying | No | Name of the fitness class. |
| description | text | Yes | Description of the class. |
| difficulty_level | character varying | Yes | Difficulty level of the class. |
| created_at | timestamp with time zone | Yes | Date and time the class was created. |

## 8. Class Schedules Table

**Purpose:** Stores scheduled fitness classes and assigned trainers.

| Column | Data Type | Nullable | Description |
|---|---|---|---|
| id | integer | No | Schedule identifier and primary key. |
| class_id | integer | No | References the fitness class. |
| trainer_id | integer | No | References the assigned trainer. |
| schedule_date | date | No | Date of the scheduled class. |
| start_time | time without time zone | No | Starting time of the class. |
| end_time | time without time zone | No | Ending time of the class. |
| capacity | integer | No | Maximum class capacity. |

## 9. Bookings Table

**Purpose:** Records member bookings for class schedules.

| Column | Data Type | Nullable | Description |
|---|---|---|---|
| id | integer | No | Booking identifier and primary key. |
| member_id | integer | No | References the member who made the booking. |
| schedule_id | integer | No | References the selected class schedule. |
| booking_date | timestamp with time zone | Yes | Date and time the booking was recorded. |
| status | USER-DEFINED | No | Current booking status. |

## 10. Workout Progress Table

**Purpose:** Stores workout records and progress information for gym members.

| Column | Data Type | Nullable | Description |
|---|---|---|---|
| id | integer | No | Workout record identifier and primary key. |
| member_id | integer | No | References the member. |
| workout_type | character varying | No | Type or name of the workout. |
| weight_kg | numeric | Yes | Workout weight in kilograms. |
| duration_minutes | integer | Yes | Workout duration in minutes. |
| workout_date | date | No | Date the workout was performed. |
| notes | text | Yes | Additional workout notes. |
| created_at | timestamp with time zone | Yes | Date and time the record was created. |

## 11. Database Relationships

The database uses the following relationships:

- Profiles are linked to Members.
- Members are linked to Memberships.
- Membership Plans are linked to Memberships.
- Fitness Classes are linked to Class Schedules.
- Trainers are linked to Class Schedules.
- Members are linked to Bookings.
- Class Schedules are linked to Bookings.
- Members are linked to Workout Progress.

The Bookings table functions as a junction table connecting Members and Class Schedules.

## 12. Data Integrity

The database uses primary keys, foreign keys, unique constraints, check constraints, and Row Level Security (RLS) policies to help maintain data integrity and control access.

## 13. Conclusion

The Data Dictionary provides a reference for understanding the structure and purpose of each table and column in the FitTrack Gym Management System.