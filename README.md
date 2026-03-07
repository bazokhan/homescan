# HomeScan

HomeScan is a React single-page application for managing internal operations, mainly:

- user authentication
- appointments workflow
- accounting transactions and reporting

The app uses GraphQL (Apollo client cache + local token state) and Firebase configuration, and appears to be designed for a small service/business admin workflow.

## Tech Stack

- React 16 (Create React App)
- React Router v5
- Apollo Client (`apollo-boost`) + `react-apollo-hooks`
- Firebase SDK
- Formik
- React Table

## Project Structure

- `src/app`: app bootstrap, auth context, route guards, global routes
- `src/layout`: top-level layout (`Header`, `Main`)
- `src/pages/login`, `src/pages/signup`: auth screens
- `src/pages/appointments`: appointments routes and screens
- `src/pages/accounting`: transactions list/create/edit/report flows
- `src/pages/home`: authenticated home page

## Environment Variables

The app expects these variables (read in `src/app/constants.js`):

- `REACT_APP_SERVER`
- `REACT_APP_API_KEY`
- `REACT_APP_AUTH_DOMAIN`
- `REACT_APP_DB_URL`
- `REACT_APP_PROJECT_ID`
- `REACT_APP_BUCKET`
- `REACT_APP_MESSAGE_ID`
- `REACT_APP_ID`

## Run Locally

1. Use the supported Node version (required for `react-scripts@3`):
   - `nvm use 16.20.2`
   - If not installed yet: `nvm install 16.20.2`
2. Install dependencies:
   - `yarn install`
3. Start development server:
   - `yarn start`
4. Optional checks:
   - `yarn test`
   - `yarn lint`
5. Build production bundle:
   - `yarn build`

## Current Progress

This repository is in an **early-to-mid prototype stage**.

### What is implemented

- Routing shell with protected routes (`AuthenticatedRoute`)
- Basic auth token flow using Apollo cache (login/logout state handling)
- Login and signup pages
- Appointments module route structure (list/create/details/sub-actions)
- Accounting module with in-memory transactions:
  - list
  - create form (Formik validation)
  - edit form
  - tabular report (`react-table` with pivots)

### What is still incomplete / provisional

- Several pages are placeholders (for example, `Home`, appointments screens)
- Appointments detail actions all point to the same temporary edit component
- Accounting data is local component state (not persisted to backend)
- Login currently uses a fake submit path in UI logic
- Minimal testing coverage (single render-smoke test)
- No polished UX/styling layer yet (mostly basic markup)

## Notes

- The app includes Firebase initialization and GraphQL endpoint wiring, but domain features are not fully wired to persistent backend data yet.
- The current branch contains active work on accounting transaction sub-pages, which is consistent with ongoing feature development.
