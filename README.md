# AuditLens Frontend Only

This folder contains only the website frontend:
- `index.html` — page structure
- `css/style.css` — styling and responsive layout
- `js/script.js` — interactive demo behavior

## Open the website
1. Extract the ZIP.
2. Open the folder.
3. Double-click `index.html` or open it in Chrome.
4. For a better development workflow, open the folder in VS Code and use the Live Server extension.

## What works now
- Navigation between pages
- Responsive sidebar menu
- Dark mode toggle
- Sample dashboard charts
- Search demo clients
- Add a temporary demo client
- Select/drag a CSV file (selection only)

## What is not connected
This is a frontend-only prototype. It does not have a Python backend, database, real financial calculations, AI/ML models, SHAP explanations, authentication or PDF report generation. All displayed portfolio values are illustrative sample data. A client added in the browser is not saved after refreshing.

## Next steps you should do yourself
1. **Backend:** Create a Python Flask project. Add API routes for company records, CSV upload, analysis, dashboard summary and reports.
2. **Database:** Start with SQLite for the college prototype. Create tables for companies, financial records, assessments and users.
3. **Connect frontend to backend:** Replace the demo arrays and temporary click handlers in `js/script.js` with `fetch()` calls to your Flask API. The file input should send `FormData` to the CSV upload endpoint.
4. **Financial calculations:** Implement and test the required financial ratios and the chosen Beneish M-Score and Altman Z-Score formulas. Confirm that all required input variables are available.
5. **Machine learning:** Prepare a documented dataset, define the target variable, split training/test data, train candidate models and evaluate them. Do not call a rule-based score an AI prediction.
6. **Explainability:** Add SHAP only after training a suitable model; display the main contributing features with clear explanations.
7. **Benchmarking:** Obtain comparable company data by sector and financial year; calculate peer statistics.
8. **Reports:** Generate an audit planning PDF using ReportLab, including data limitations and human-review notes.
9. **Security:** Before real client data, add authentication, password hashing, role-based permissions, input validation, secure configuration, audit logs and backups. Do not expose confidential financial data in a public demo.

Keep the frontend and backend separate. The browser should call backend endpoints; it should never connect directly to the database.
