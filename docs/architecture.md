# Architecture

## Backend Architecture
- Node.js + Express server inside `backend/src`.
- `routes/` defines the `/api/sales` and `/api/filter-options` endpoints.
- `controllers/` contains the sales controller that:
  - Builds a MongoDB query object from search, filters, and ranges.
  - Applies sorting and pagination.
  - Returns data plus pagination metadata.
- `models/` defines the Sales schema mapped to the provided dataset fields (customer, product, sales, and operational fields).
- MongoDB Atlas is used as the primary data store.

## Frontend Architecture
- React (Vite) app inside `frontend/src`.
- `App.jsx` holds the main page layout: header, filter sidebar, search bar, sort dropdown, table, and pagination.
- State hooks store:
  - Data and pagination info from the API.
  - Filter/search/sort/page state.
- Axios is used in a service layer (or directly in App) to call the backend with query parameters.

## Data Flow
1. User interacts with filters/search/sort/pagination in the React UI.
2. Frontend builds a query string (e.g. `?search=Neha&gender=Female&region=North&sortBy=date&sortOrder=-1&page=2`).
3. Request is sent to `GET /api/sales`.
4. Backend controller converts query parameters into a MongoDB filter + sort + skip/limit.
5. MongoDB returns matching records and total count.
6. Backend responds with `{ data, pagination }`.
7. Frontend updates the table and pagination controls.

## Folder Structure

### Backend (`/backend`)
- `src/index.js` – Express app entry point.
- `src/routes/` – API route definitions.
- `src/controllers/` – Request handlers (business logic for search/filter/sort/pagination).
- `src/models/` – Mongoose models for the Sales collection.
- `src/utils/` or `src/services/` – Any helper logic (if used).

### Frontend (`/frontend`)
- `src/App.jsx` – Main dashboard page.
- `src/components/` – Reusable UI components (if extracted).
- `src/styles/` – Global or component styles (App.css).
- `src/services/` – API helper functions (if used).

## Module Responsibilities
- **Sales Controller**: Parse query params, build Mongo filters, apply sort and pagination, return response.
- **Sales Model**: Map MongoDB documents to fields like customerName, phoneNumber, gender, region, category, amounts, etc.
- **App / UI Components**: Manage UI state, render filters, search bar, table, and pagination; call backend on any change.
- **API Service (if present)**: Wrap Axios GET calls so components stay clean and focused on rendering.
