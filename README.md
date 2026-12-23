# User App

A React app to manage a list of users: add, edit and delete them.

It talks to the REST API in the [my-api](https://github.com/rafi-in-the-loop/my-api) repository.

## Live Demo

- **Frontend:** https://user-app-kappa-snowy.vercel.app
- **Backend API:** https://my-api-y34t.onrender.com/users

> **Note:** The backend is hosted on Render's free tier, so the first request after inactivity may take up to a minute to wake up. Data is stored in a Neon PostgreSQL database and is not lost when the server restarts.

## Features

- Load the user list from the API
- Add a new user with a form
- Edit a user using the same form (the button changes from Add to Save)
- Cancel an edit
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

To use a different API address, create a `.env` file with:

```
VITE_API_URL=https://your-api-address
```

## Built With

- React
- Vite
- JavaScript
- Deployed on Vercel

## What I Learned

- Keeping data in state with `useState` and loading it with `useEffect`
- Controlled form inputs (`value` and `onChange`)
- Updating lists without changing the old array: `map` for edit, `filter` for delete, spread for add
- Using a `key` when rendering lists
- Handling loading and error states, and checking `response.ok`
- Reusing one form for both create and update with an `editingId` state
- Using environment variables (`VITE_` prefix in Vite) for the API address
- Deploying a frontend to Vercel and connecting it to a hosted API

## AI Assistance

I wrote the React code myself, with hints and some direct fixes from AI, and fixed the bugs I found while testing.

## Future Improvements

- Split the form and the list into separate components
- Disable the buttons while a request is in progress
- Add authentication
