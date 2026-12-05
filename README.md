# 💧 Water Intake Tracker

A web application where users set a daily water goal, log their drinks and see their daily progress. Built with React and Firebase for my Firebase assignment.

## Features
- Sign up, log in and log out (Firebase Authentication)
- Set and update a daily water goal
- Add a drink (amount in ml and drink type)
- See today's drinks and the total
- Edit or delete a drink
- Progress bar showing today's total against the goal

## Technologies
- React (Vite)
- Firebase Authentication (Email/Password)
- Cloud Firestore
- Firebase Security Rules
- Vercel (hosting)
- Firebase free plan (Spark) only

## CRUD Operations
| Operation | Where it is used |
|---|---|
| Create | Sign up creates the user document, Add drink creates a log |
| Read | Loads the daily goal and today's drinks |
| Update | Save goal and Edit drink |
| Delete | Delete drink |

## Firestore Structure
```
users/{userId}               -> { dailyGoal: 2000 }
users/{userId}/logs/{logId}  -> { amount, type, date, createdAt }
```

## Security Rules
- A user must be logged in to read or write data
- A user can only read and write their own data
- The daily goal and drink amount must be numbers greater than 0
- The drink type must be text

## How to Run Locally
1. Clone the repository and open the folder
2. Run `npm install`
3. Create a `.env` file in the main folder with your Firebase values:
```
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```
4. Run `npm run dev` and open `http://localhost:5173`

## Live Link
https://water-intake-tracker-app.vercel.app

## Author
Maryam