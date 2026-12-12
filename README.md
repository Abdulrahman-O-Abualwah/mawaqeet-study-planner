# Mawaqeet – Study Planner 🕌

**CPIT-405 Internet Applications – Project**
Abdulrahman Osama Abu Alwah · 2338111

**Live demo:** https://abdulrahman-o-abualwah.github.io/mawaqeet-study-planner/

Demo login: `emilys` / `emilyspass` (or create your own account)

---

## The problem

Students in Saudi Arabia plan their study around five daily prayers whose times change every day. Ordinary to-do apps don't know about prayer times, so students guess how much free time they really have, and their study plans end up unrealistic.

**Mawaqeet** (مواقيت, "appointed times") is a React web app for KAU students that:

- shows **today's prayer times** for their city, live from an external API,
- works out the **free study windows** between prayers,
- keeps a **study planner** of tasks by course, due date, study time and priority,
- compares the study time the tasks need with the free time available today.

## Features

| Requirement | How Mawaqeet does it |
| --- | --- |
| User authentication through a service | Log in and sign up through the [DummyJSON auth service](https://dummyjson.com/docs/auth) (`POST /auth/login`, `POST /users/add`). The returned token and user are kept in `AuthContext`. |
| Protected routes | `/dashboard` and `/planner` are wrapped in `<ProtectedRoute>`. Guests are redirected to `/login` and taken back to the page they wanted after logging in. |
| External API | Prayer times from the [Aladhan API](https://aladhan.com/prayer-times-api) (`/v1/timingsByCity`, Umm Al-Qura method), fetched in `useEffect` whenever the city changes. |
| React components & props | 7 reusable components (`Navbar`, `Footer`, `ProtectedRoute`, `PrayerTimes`, `TaskForm`, `TaskList`, `TaskItem`) that pass data and callbacks through props. |
| State management | `useState` in every form and list, `useContext` for the logged-in user, and a custom `useTasks` hook that saves each user's tasks to `localStorage`. |
| Routing & navigation | React Router 6 (`HashRouter`) with 7 routes, including a 404 page, `NavLink` active styles and a mobile menu. |
| Form validation & events | Login, sign-up and task forms validate on submit and show a message under each invalid field (course code pattern, dates not in the past, matching passwords, and more). |
| Accessibility | Labels on every input, `aria-invalid` / `aria-describedby` on errors, `role="alert"` and `aria-live` messages, a skip link, visible focus outlines, `aria-pressed` filter buttons and keyboard-usable checkboxes. |
| Deployment | Built with Vite and deployed to GitHub Pages by a GitHub Actions workflow on every push to `main`. |

## Screenshots

| Home | Dashboard |
| --- | --- |
| ![Home page](docs/screenshots/home.png) | ![Dashboard with prayer times and study windows](docs/screenshots/dashboard.png) |

| Planner | Form validation |
| --- | --- |
| ![Planner with tasks](docs/screenshots/planner.png) | ![Validation messages on the task form](docs/screenshots/planner-validation.png) |

## Project structure

```
src/
├── main.jsx                 entry point: HashRouter + AuthProvider
├── App.jsx                  routes and layout
├── api.js                   calls to DummyJSON (auth) and Aladhan (prayer times)
├── styles.css
├── context/
│   └── AuthContext.jsx      login, register, logout, current user
├── components/
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── ProtectedRoute.jsx
│   ├── PrayerTimes.jsx      fetches and shows prayer times + study windows
│   ├── TaskForm.jsx         add-task form with validation
│   ├── TaskList.jsx         filter (all / to do / done) and search
│   └── TaskItem.jsx
├── pages/
│   ├── Home.jsx   Login.jsx   Register.jsx
│   ├── Dashboard.jsx        (protected)
│   ├── Planner.jsx          (protected)
│   ├── About.jsx  NotFound.jsx
└── utils/
    ├── time.js              time maths for prayers and study windows
    └── useTasks.js          custom hook: tasks saved per user
```

## Run it locally

You need Node.js 18 or newer.

```bash
git clone https://github.com/Abdulrahman-O-Abualwah/mawaqeet-study-planner.git
cd mawaqeet-study-planner
npm install
npm run dev        # open the URL Vite prints, e.g. http://localhost:5173
```

Build for production:

```bash
npm run build      # output in dist/
npm run preview
```

## Deployment

`.github/workflows/deploy.yml` installs, builds and publishes `dist/` to GitHub Pages on every push to `main`. In the repository settings, **Pages → Source** is set to **GitHub Actions**. The README screenshots are made by `scripts/screenshots.mjs`, run from the *Update README screenshots* workflow.

## Notes and limits

- DummyJSON is a practice API: sign-up returns a real new user ID, but the account isn't stored on their server, so a new account can't log in again later. The demo account always works.
- Tasks are stored in the browser (`localStorage`), separately for each user ID.
- Prayer times use method 4 (Umm Al-Qura University, Makkah), the calculation used in Saudi Arabia.
