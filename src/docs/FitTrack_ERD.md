
# FITTRACK GYM MANAGEMENT SYSTEM
## Entity Relationship Diagram (ERD)

### 1. Database Overview

The FitTrack Gym Management System uses nine main application tables:

1. profiles
2. members
3. trainers
4. membership_plans
5. memberships
6. fitness_classes
7. class_schedules
8. bookings
9. workout_progress

### 2. Entity Relationship Diagram

```mermaid
erDiagram
    PROFILES ||--o| MEMBERS : "has"
    MEMBERS ||--o{ MEMBERSHIPS : "owns"
    MEMBERSHIP_PLANS ||--o{ MEMBERSHIPS : "defines"
    FITNESS_CLASSES ||--o{ CLASS_SCHEDULES : "has"
    TRAINERS ||--o{ CLASS_SCHEDULES : "handles"
    MEMBERS ||--o{ BOOKINGS : "makes"
    CLASS_SCHEDULES ||--o{ BOOKINGS : "receives"
    MEMBERS ||--o{ WORKOUT_PROGRESS : "records"

    PROFILES {
        uuid id PK
        varchar full_name
        varchar email
        user_defined role
        varchar contact_number
        timestamptz created_at
    }

    MEMBERS {
        integer id PK
        uuid profile_id FK
        date join_date
        varchar status
    }

    TRAINERS {
        integer id PK
        varchar full_name
        varchar email
        varchar contact_number
        varchar specialization
        timestamptz created_at
    }

    MEMBERSHIP_PLANS {
        integer id PK
        varchar plan_name
        integer duration_days
        numeric price
    }

    MEMBERSHIPS {
        integer id PK
        integer member_id FK
        integer plan_id FK
        date start_date
        date end_date
        user_defined status
        timestamptz created_at
    }

    FITNESS_CLASSES {
        integer id PK
        varchar class_name
        text description
        varchar difficulty_level
        timestamptz created_at
    }

    CLASS_SCHEDULES {
        integer id PK
        integer class_id FK
        integer trainer_id FK
        date schedule_date
        time start_time
        time end_time
        integer capacity
    }

    BOOKINGS {
        integer id PK
        integer member_id FK
        integer schedule_id FK
        timestamptz booking_date
        user_defined status
    }

    WORKOUT_PROGRESS {
        integer id PK
        integer member_id FK
        varchar workout_type
        numeric weight_kg
        integer duration_minutes
        date workout_date
        text notes
        timestamptz created_at
    }
```

### 3. Relationship Description

| Relationship | Description |
|---|---|
| Profiles – Members | A member record is linked to a user profile. |
| Members – Memberships | One member can have multiple memberships. |
| Membership Plans – Memberships | One plan can be used by multiple memberships. |
| Fitness Classes – Class Schedules | One class can have multiple schedules. |
| Trainers – Class Schedules | One trainer can handle multiple schedules. |
| Members – Bookings | One member can make multiple bookings. |
| Class Schedules – Bookings | One schedule can receive multiple bookings. |
| Members – Workout Progress | One member can have multiple workout records. |

### 4. Junction Table

The `bookings` table serves as the junction table between `members` and `class_schedules`.

It connects members to the class schedules they book. A unique constraint on `member_id` and `schedule_id` prevents duplicate bookings for the same schedule.

### 5. Database Constraints

The database includes:

- Primary Keys (PK)
- Foreign Keys (FK)
- UNIQUE constraints
- CHECK constraints
- Referential integrity rules

### 6. Supabase Authentication Relationship

The `profiles.id` column is linked to the Supabase Authentication `auth.users.id`.

The `auth.users` table is managed by Supabase and is not included among the nine public application tables shown in this ERD.

### 7. Data Verification

The column names and data types in this ERD were checked against the live Supabase database using `information_schema.columns`.

The ERD represents the reconstructed application database structure.