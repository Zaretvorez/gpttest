# L_Shop Project Brief

This repository currently serves as a working space for the L_Shop lab assignment. Below is a cleaned-up and structured summary of the requirements provided by the instructor so the team can align on scope and expectations.

## Legend

- ❗ — mandatory
- ❓ — theoretical summary / reference
- ⏳ — deadline
- ⚖️ — grading
- 📚 — prior theory/lab questions
- 💻 — live task (live coding/demo)

## References (❓)

- Express.js docs: https://expressjs.com/
- Express + TS video: https://www.youtube.com/watch?v=tKM44vPHU0U
- Advanced Express + TS: https://www.youtube.com/watch?v=dDeWWQWMM-Y
- TypeScript docs: https://www.typescriptlang.org/
- TypeScript (Ulbi): https://www.youtube.com/watch?v=LWtHl__oEWc
- TS setup for Express

## Repository and Workflow (❗)

1. Repository name must be **L_Shop**.
2. Commit history must be preserved. No “we sent to lead” excuses.
3. Create an **empty** branch called `review` at project start. When the project is ready, open a PR from `main`/`master` into `review` and **do not close** it.
4. Backend must be **Express + TypeScript**.
5. Frontend must be client-side rendered (no SSR).
6. Use Prettier + ESLint for clean code.
7. If the team has 3 people, remove the “delivery” controller requirement (only 3 controllers: users, products, cart).

## Goal (❓)

Build a team-based prototype of a standard online store. Teams select the store theme and may implement multiple themes with conditional logic.

## Backend Requirements (❗)

1. Project structure: follow a consistent structure (example structure provided by instructor).
2. Registration and authentication:
   - Registration/auth form must accept name, email, login, phone, password.
   - On login, user is considered registered and sees their active cart and deliveries.
   - User data must be stored in a JSON file (name yours appropriately).
   - Registration creates a cookie **not visible** via `document.cookie`. Cookie expires in 10 minutes.
3. Main page with products (available to all users):
   - Minimal product structure must follow the instructor’s example.
   - Implement:
     - Search by name/description
     - Sort by price
     - Filter by categories and availability + your custom conditions
     - Add to cart via button/icon (only registered users). Session handling must be correct.
     - Quantity counter for cart additions
4. Cart page:
   - Render cart items (example provided).
   - Implement:
     - Increase/decrease item quantity
     - Remove item
   - Ability to organize delivery from cart
5. Delivery page:
   - Form for address, phone, email, payment
   - Remove items from cart after successful delivery creation
   - Optional captcha
6. Persist data in JSON files (no DB required).
7. Full typing required in both FE/BE (no `any`, no implicit `any`).
8. Common solutions/boilerplates are expected. Controllers may resemble CRUD but must fit the task.
9. Support query parameters.

## Frontend Requirements (❗)

1. Must be SPA.
2. Must be written in TypeScript (no `any`).
3. Frameworks allowed: React/Vue or custom; **do not use Angular**.
4. Styling: clear UI for product cards, filters, cart, and delivery.
5. Use a component-based approach.
6. UI examples (not strict design requirements):
   - Registration: https://share.cleanshot.com/BQLdRH0M
   - Home: https://share.cleanshot.com/yf4hHHNb
   - Cart: https://share.cleanshot.com/cVpjbgC9
   - Delivery: https://share.cleanshot.com/qBL6dpdf
7. Add data-attributes for automated checks:
   - `data-title` on product name (home)
   - `data-price` on product price (home)
   - `data-title="basket"` on product name (cart)
   - `data-price="basket"` on product price (cart)
   - `data-registration` on registration form
   - `data-delivery` on delivery form
8. Implement URL routing.

## Grading (⚖️)

1. Backend implementation quality.
2. Typing coverage and correctness.
3. Frontend quality, component use, and overall implementation.

## Team Process Tips

- Use PRs for all changes; restrict direct merges to `main`.
- Create review threads for issues; developers fix their own problems.
- The team lead is responsible for final delivery and schedule adherence.

## Initial Project Scaffold

- `backend/` — Express + TypeScript server entry point and config.
- `frontend/` — Vite + TypeScript SPA entry point.
- `shared/` — Shared TypeScript types for FE/BE.

This scaffold is intended to be expanded with controllers, JSON storage, and UI components per the requirements above.
