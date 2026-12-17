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