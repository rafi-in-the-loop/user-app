# User App

A React app to manage a list of users: add, edit and delete them.

It talks to the REST API in the [my-api](https://github.com/rafi-in-the-loop/my-api) repository, so start that first.

## Live Demo

- **Frontend:** https://user-app-kappa-snowy.vercel.app
- **Backend API:** https://my-api-y34t.onrender.com/users

> **Note:** The backend is hosted on Render's free tier, so the first request after inactivity may take up to a minute to wake up. Because SQLite runs on an ephemeral filesystem, data resets to the default sample users on server restart.

## Features

- Load the user list from the API
- Add a new user with a form
- Edit a user using the same form (the button changes from Add to Save)
- Delete a user
- Loading, error and empty states
- Blocks empty or space-only names and cities

## Run Locally

1. Start the API (see the my-api README). It must run on `http://localhost:3000`.
2. Then:

```bash
git clone https://github.com/rafi-in-the-loop/user-app.git
cd user-app
npm install
npm run dev
```

Open the address shown in the terminal (usually `http://localhost:5173`).

## Built With

- React
- Vite
- JavaScript

## What I Learned

- Keeping data in state with `useState` and loading it with `useEffect`
- Controlled form inputs (`value` and `onChange`)
- Updating lists without changing the old array: `map` for edit, `filter` for delete, spread for add
- Using a `key` when rendering lists
- Handling loading and error states, and checking `response.ok`
- Reusing one form for both create and update with an `editingId` state

## AI Assistance

I wrote the React code myself, with hints and some direct fixes from AI, and fixed the bugs I found while testing.

## Future Improvements

- Move the API address into an environment variable
- Split the form and the list into separate components
- Add a Cancel button while editing
- Deploy the app
