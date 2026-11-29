# Repository Guidelines

## Project Structure & Module Organization

ShopLedger is a Node.js application using Express 4 and a plain browser UI. `server.js` serves the static files in `public/`, mounts API routers, and serves printable invoices. The UI is in `public/index.html`, `public/css/style.css`, and `public/js/app.js`. API handlers live in `routes/`: products and coupons, orders, customer accounts and settlements, and reports. Business logic is in `lib/`, organized into order, inventory, pricing, coupon, tax, ledger, date, report, invoice, and JSON-store modules. `config.js` holds app settings; `data/db.json` is the file-backed business store. Tests live in `test/`.

## Build, Test, and Development Commands

- `npm start` runs `node server.js` (port 3000 by default).
- `node --test` runs tests using Node’s built-in test runner.
- `npm test` is a placeholder that prints “Error: no test specified” and exits unsuccessfully; use `node --test` instead.

No build, lint, or formatter command is configured.

## Coding Style & Naming Conventions

Follow the existing CommonJS JavaScript style: two-space indentation, semicolons, and single-quoted strings. Use lower camel case for functions and variables. Keep code in the module responsible for that behavior. Name test files `*.test.js` and use focused test names that describe the behavior being pinned. No formatter or linter is configured; match the surrounding file style.

## Testing Guidelines

Use `node:test` and `node:assert/strict`. Write **characterization tests** before changing behaviour, including tests for surprising current behavior. Use in-memory fixtures: tests must never read or write `data/db.json`. Run `node --test` and confirm all tests pass. Do not add dependencies.

## Change Rules

- Change only the module the ticket is about, with focused tests for that module as needed.
- Do not add dependencies.
- Tests must never touch `data/db.json`.

## Commit & Pull Request Guidelines

Recent commits use short, lowercase summaries, such as `support hsn gst slabs and coupon maxDiscount caps`. Keep commit subjects concise and consistent. A pull request should explain the user-visible or internal behavior change, identify the affected module, list test commands and results, and link the ticket when available. Include screenshots for UI changes when they clarify the result.

## Configuration

Shop identity, tax slabs, coupons, inventory settings, and port are defined in `config.js`. Changes to tax or coupon configuration affect checkout and invoice calculations; cover their current behavior with characterization tests before changing it.
