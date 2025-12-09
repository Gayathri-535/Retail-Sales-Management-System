# TruEstate Retail Sales Management System

## Overview
A full‑stack sales management dashboard that allows users to explore retail transactions with advanced search, multi‑filtering, sorting, and pagination on top of a large MongoDB dataset. The UI follows the TruEstate assignment structure with a filter panel, search bar, transaction table, and pagination controls.

## Tech Stack
- Frontend: React (Vite), Axios, CSS
- Backend: Node.js, Express.js
- Database: MongoDB (Atlas)
- Deployment: (to be filled after you deploy)

## Search Implementation Summary
- Full‑text search on `customerName` and `phoneNumber` using a case‑insensitive regex match in MongoDB.
- Search works together with all active filters, sorting, and pagination on the same API endpoint.

## Filter Implementation Summary
- Multi‑select filters for Region, Gender, Product Category, Payment Method and Tags.
- Range filters for Age and Date; all filters are combined into a single MongoDB query object and can be used together.
- Filter state is stored in React and sent as query parameters to the backend.

## Sorting Implementation Summary
- Sorting supported on Date (Newest/Oldest), Quantity and Customer Name (A–Z / Z–A).
- Sort field and order are sent as query parameters and applied using `.sort()` in MongoDB, while preserving current filters and search.

## Pagination Implementation Summary
- Server‑side pagination with a fixed page size of 10 records.
- Backend calculates `totalRecords`, `totalPages`, `currentPage`, `hasNextPage`, and `hasPrevPage`.
- Frontend shows Previous/Next buttons and keeps filters/search/sort in the query when changing pages.

## Setup Instructions
1. **Backend**
   - `cd backend`
   - Create `.env` with `MONGODB_URI` and `PORT=5000`
   - Install deps: `npm install`
   - Run server: `node src/index.js` (or `npm start` if you added a script)

2. **Frontend**
   - `cd frontend`
   - In config or constants, set `API_BASE_URL` to `http://localhost:5000/api`
   - Install deps: `npm install`
   - Run dev server: `npm run dev`
   - Open the shown localhost URL in the browser
