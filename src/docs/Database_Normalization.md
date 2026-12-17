# FITTRACK GYM MANAGEMENT SYSTEM
# DATABASE NORMALIZATION

## 1. Introduction

Database normalization is the process of organizing data into related tables to reduce data duplication, improve data consistency, and maintain data integrity.

The FitTrack Gym Management System uses a relational database with nine main application tables.

## 2. Unnormalized Form (UNF)

In an unnormalized database, information about members, trainers, classes, schedules, memberships, bookings, and workout records could be stored together in one large table.

For example, a member's information might be repeated whenever that member books another class or records another workout.

This structure can cause:

- Repeated member information.
- Duplicate trainer and class details.
- Difficulty updating records.
- Inconsistent information.
- Problems when inserting or deleting records.

## 3. First Normal Form (1NF)

A table satisfies First Normal Form when:

- Each column contains a single value.
- Each record can be uniquely identified.
- There are no repeating groups or multi-valued columns.

In FitTrack, information is separated into individual records and tables.

Examples:

- Member details are stored in the `members` table.
- Trainer details are stored in the `trainers` table.
- Fitness class details are stored in the `fitness_classes` table.
- Workout records are stored in the `workout_progress` table.

This organization helps ensure that each field stores an individual value.

## 4. Second Normal Form (2NF)

A table satisfies Second Normal Form when:

- It already satisfies First Normal Form.
- Every non-key attribute depends on the whole primary key.
- There are no partial dependencies on part of a composite key.

FitTrack uses separate tables for information that belongs to different entities.

Examples:

- Membership plan details are stored in `membership_plans`.
- Member enrollment details are stored in `memberships`.
- Class information is stored in `fitness_classes`.
- Booking information is stored in `bookings`.

The `bookings` table connects members and class schedules using foreign keys.

## 5. Third Normal Form (3NF)

A table satisfies Third Normal Form when:

- It already satisfies Second Normal Form.
- Non-key attributes depend on the primary key, the whole key, and nothing but the key.
- There are no transitive dependencies among non-key attributes.

FitTrack separates related information into appropriate tables.

Examples:

- Trainer information is stored separately from class schedules.
- Fitness class information is stored separately from class schedules.
- Membership plan information is stored separately from member memberships.
- User profile information is stored separately from member records.

Foreign keys connect the related records without unnecessarily repeating descriptive information.

## 6. Normalized Database Tables

The FitTrack database contains these nine main application tables:

1. `profiles` – User profile and role information.
2. `members` – Gym member records.
3. `trainers` – Trainer information.
4. `membership_plans` – Available membership plans.
5. `memberships` – Member enrollment records.
6. `fitness_classes` – Fitness class information.
7. `class_schedules` – Class schedules and assigned trainers.
8. `bookings` – Member class bookings.
9. `workout_progress` – Member workout records.

## 7. Benefits of Normalization

Normalization provides the following benefits:

- Reduces unnecessary data duplication.
- Improves data consistency.
- Helps maintain referential integrity.
- Makes database maintenance easier.
- Organizes information into related entities.
- Supports more reliable database operations.

## 8. Conclusion

The FitTrack Gym Management System uses a relational database structure that separates user profiles, members, trainers, membership plans, memberships, fitness classes, schedules, bookings, and workout progress.

The design follows the principles of First, Second, and Third Normal Forms through the separation of entities and the use of primary and foreign keys.

**Documentation note:** This section describes the intended normalization of the current database design. A formal 3NF certification requires reviewing all functional dependencies and actual constraints in the database.

DATA DICTIONARY

1. PROFILES

Stores user account information connected to Supabase Authentication.

| Column | Data Type | Constraint / Description |
| id | UUID | Primary Key, Foreign Key to auth.users |
| full_name | VARCHAR | NOT NULL |
| email | VARCHAR | NOT NULL, UNIQUE |
| role | user_role | NOT NULL, DEFAULT member |
| contact_number | VARCHAR | Nullable |
| created_at | TIMESTAMPTZ | DEFAULT now() |

2. MEMBERS

Stores registered gym member information.

| Column | Data Type | Constraint / Description |
| id | INTEGER | Primary Key, Identity |
| profile_id | UUID | NOT NULL, UNIQUE, Foreign Key |
| join_date | DATE | NOT NULL |
| status | VARCHAR | NOT NULL, DEFAULT active |

3. TRAINERS

Stores gym trainer information.

| Column | Data Type | Constraint / Description |
| id | INTEGER | Primary Key, Identity |
| full_name | VARCHAR | NOT NULL |
| email | VARCHAR | UNIQUE, Nullable |
| contact_number | VARCHAR | Nullable |
| specialization | VARCHAR | Nullable |
| created_at | TIMESTAMPTZ | DEFAULT now() |

4. FITNESS_CLASSES

Stores available fitness classes.

| Column | Data Type | Constraint / Description |
| id | INTEGER | Primary Key, Identity |
| class_name | VARCHAR | NOT NULL, UNIQUE |
| description | TEXT | Nullable |
| difficulty_level | VARCHAR | Nullable |
| created_at | TIMESTAMPTZ | DEFAULT now() |

5. CLASS_SCHEDULES

Stores class schedules and assigned trainers.

| Column | Data Type | Constraint / Description |
| id | INTEGER | Primary Key, Identity |
| class_id | INTEGER | NOT NULL, Foreign Key |
| trainer_id | INTEGER | NOT NULL, Foreign Key |
| schedule_date | DATE | NOT NULL |
| start_time | TIME | NOT NULL |
| end_time | TIME | NOT NULL, CHECK end_time > start_time |
| capacity | INTEGER | NOT NULL, CHECK > 0 |


6. MEMBERSHIP_PLANS

Stores available gym membership plans.

| Column | Data Type | Constraint / Description |
| id | INTEGER | Primary Key, Identity |
| plan_name | VARCHAR | NOT NULL, UNIQUE |
| duration_days | INTEGER | NOT NULL, CHECK > 0 |
| price | NUMERIC | NOT NULL, CHECK >= 0 |

7. MEMBERSHIPS

Stores member enrollment records.

| Column | Data Type | Constraint / Description |
| id | INTEGER | Primary Key, Identity |
| member_id | INTEGER | NOT NULL, Foreign Key |
| plan_id | INTEGER | NOT NULL, Foreign Key |
| start_date | DATE | NOT NULL |
| end_date | DATE | NOT NULL, CHECK end_date > start_date |
| status | membership_status | NOT NULL, DEFAULT active |
| created_at | TIMESTAMPTZ | DEFAULT now() |

8. BOOKINGS

Stores member reservations for scheduled fitness classes.

| Column | Data Type | Constraint / Description |
| id | INTEGER | Primary Key, Identity |
| member_id | INTEGER | NOT NULL, Foreign Key |
| schedule_id | INTEGER | NOT NULL, Foreign Key |
| booking_date | TIMESTAMPTZ | DEFAULT now(), Nullable |
| status | booking_status | NOT NULL, DEFAULT pending |

Unique Constraint: member_id + schedule_id.

9. WORKOUT_PROGRESS

Stores member workout and fitness progress records.

| Column | Data Type | Constraint / Description |
| id | INTEGER | Primary Key, Identity |
| member_id | INTEGER | NOT NULL, Foreign Key |
| workout_type | VARCHAR | NOT NULL |
| weight_kg | NUMERIC | Nullable, CHECK > 0 if provided |
| duration_minutes | INTEGER | Nullable, CHECK > 0 if provided |
| workout_date | DATE | NOT NULL |
| notes | TEXT | Nullable |
| created_at | TIMESTAMPTZ | DEFAULT now() |

ENUM TYPES

1. user_role
   - admin
   - member

2. booking_status
   - pending
   - confirmed
   - cancelled
   - attended

3. membership_status
   - active
   - expired
   - cancelled

   DATABASE SUMMARY

The FitTrack Gym Management System contains:

- 9 Main Application Tables
- 9 Primary Keys
- 9 Foreign Key Relationships
- 6 UNIQUE Constraints
- 7 CHECK Constraints
- 3 ENUM Types
- 22 Row Level Security Policies
- 6 Database Functions
- 2 Table Triggers
- 1 Event Trigger
- 15 Indexes

All nine application tables have Row Level Security enabled.

FUNCTIONAL DEPENDENCIES AND CANDIDATE KEYS

The following functional dependencies describe how each table's primary key determines its other attributes.

1. profiles
   id → full_name, email, role, contact_number, created_at

2. members
   id → profile_id, join_date, status

3. trainers
   id → full_name, email, contact_number, specialization, created_at

4. fitness_classes
   id → class_name, description, difficulty_level, created_at

5. class_schedules
   id → class_id, trainer_id, schedule_date, start_time, end_time, capacity

6. membership_plans
   id → plan_name, duration_days, price

7. memberships
   id → member_id, plan_id, start_date, end_date, status, created_at

8. bookings
   id → member_id, schedule_id, booking_date, status

9. workout_progress
   id → member_id, workout_type, weight_kg, duration_minutes, workout_date, notes, created_at

CANDIDATE KEYS

The database has the following additional UNIQUE constraints (alternate keys):

- profiles: email
- members: profile_id
- trainers: email (UNIQUE but nullable; not a formal candidate key)
- fitness_classes: class_name
- membership_plans: plan_name
- bookings: (member_id, schedule_id)

The bookings table uses id as its primary key and the combination of member_id and schedule_id as an additional unique candidate key.