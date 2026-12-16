# Furniture E-Commerce System Frontend

**Student:** Ishimwe Lambert  
**Student ID:** 27546  
**Project:** Furniture E-Commerce System

React frontend for the Spring Boot and PostgreSQL backend. It follows the lecturer's R1-R14 examination requirements and uses Axios for all backend data.

## Requirements
- Node.js and npm
- PostgreSQL running with the Furniture E-Commerce System database
- Spring Boot backend running on port `8080`

## Run the applications

1. Start PostgreSQL.
2. Open the backend project and run the Spring Boot application.
3. Confirm that the backend responds at `http://localhost:8080`.
4. Open a terminal in this frontend folder.
5. Install dependencies and start Vite:

```bash
npm install
npm run dev
```

6. Open `http://localhost:5173` in your browser.

If the backend uses a different port, update the single `baseURL` in `src/api/api.js`.

## Implemented examination requirements
- **R1-R2:** Axios configuration, one service file per entity, React Router menu, home page and 404 page.
- **R3-R4:** Product line and showroom CRUD, including free showrooms.
- **R5-R6:** Customer CRUD, customer history links and case-insensitive last-name search through the backend.
- **R7-R9:** Salesperson CRUD, detail page, assigned customers, product-line assignment and showroom changes.
- **R10-R12:** Sales order list, status filter, date range, order creation, valid status transitions and delete.
- **R13-R14:** Product review creation for delivered orders and customer review history with delete.
- **Bonus B1:** Home page counts for customers, salespersons, free showrooms and sales orders by status.
- **Bonus B2:** Filter sales orders between two dates.

## Project structure
- `src/api/api.js`: the only file containing the backend base URL and shared Axios error handling.
- `src/services/`: one service file per backend entity.
- `src/pages/`: one React page per examination screen.
- `src/components/`: shared layout and message components.

Pages call service functions; they do not create Axios requests or contain hard-coded business records.

## Before submission
- Test every page against your own running backend and PostgreSQL data.
- Confirm the seed data is present and add at least two future-dated sales orders for the live demonstration.
- Do not upload `node_modules`.
- Create a **private** GitHub repository named `furniture-e-commerce-system-frontend`.
- Invite `dushimimanapatrick@gmail.com` as a collaborator.
- Add your actual backend repository URL here: `[PASTE YOUR BACKEND REPOSITORY URL]`.
- Read `COMMIT-GUIDE.md` and make a separate commit after each requirement.

## Important security note
Do not commit database passwords or other credentials. Keep local secrets out of Git and use a placeholder or environment variable in any configuration shared with the lecturer.
