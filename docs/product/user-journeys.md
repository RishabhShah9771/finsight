# FinSight — User Journeys and Workflows

## 1. Document Overview

**Product:** FinSight

**Document Version:** 1.0 (Draft)

**Related Documents:**

- [Product Requirements Document](./product-requirements.md)
- [Functional Requirements Specification](./functional-requirements.md)

### 1.1 Purpose

This document defines the expected user journeys and workflows within FinSight.

Each workflow describes the actions users perform, the expected application behavior, alternative scenarios, and the intended outcome.

These workflows will guide user interface design, application development, and end-to-end testing.

### 1.2 Workflow Structure

Each workflow contains:

- Workflow identifier.
- User objective.
- Preconditions.
- Primary workflow.
- Alternative and error scenarios.
- Expected outcome.
- Related functional requirements.

## 2. WF-AUTH-001 — User Registration

### User Objective

Create a FinSight account and obtain access to a personal financial workspace.

### Preconditions

- The user does not have an authenticated session.
- The registration page is accessible.

### Primary Workflow

1. The user visits the FinSight landing page.
2. The user selects the registration option.
3. The application displays the registration form.
4. The user enters the required name, email address, and password.
5. The user submits the registration form.
6. The application validates the submitted information.
7. The application creates the user account.
8. The application directs the user to the login page.
9. The user authenticates successfully.
10. The application displays the user's financial dashboard.

### Alternative and Error Scenarios

- Required fields are missing.
- The email address is invalid.
- The password does not satisfy the authentication requirements.
- The submitted email address cannot be used to create an account.
- The registration request fails.

The application must provide appropriate feedback without exposing sensitive information.

### Expected Outcome

The user successfully creates an account and gains authenticated access to an isolated financial workspace.

### Related Requirements

FR-AUTH-001, FR-AUTH-002, FR-AUTH-006, FR-AUTH-007, FR-UX-007.

## 3. WF-AUTH-002 — User Login

### User Objective

Securely access an existing FinSight financial workspace.

### Preconditions

- The user has an existing account.
- The user is not currently authenticated.

### Primary Workflow

1. The user opens the login page.
2. The user enters their email address and password.
3. The user submits the login form.
4. The application validates the submitted information.
5. The application verifies the credentials.
6. The application establishes an authenticated session.
7. The user is redirected to the dashboard or an authorized destination.
8. The application retrieves the user's financial information.

### Alternative and Error Scenarios

- Invalid credentials.
- Missing required information.
- Authentication service failure.
- Invalid or expired authentication session.

### Expected Outcome

The authenticated user gains access to their financial workspace.

### Related Requirements

FR-AUTH-002, FR-AUTH-004, FR-AUTH-005, FR-AUTH-006, FR-AUTH-007.

## 4. WF-ONB-001 — First-Time User Experience

### User Objective

Understand the application and begin using the financial workspace.

### Preconditions

- The user has successfully authenticated.
- The user's workspace contains no financial records.

### Primary Workflow

1. The application displays the financial dashboard.
2. Dashboard metrics display appropriate empty or zero-value states.
3. The application explains how to begin managing financial information.
4. The user selects an option to create a financial account or initialize sample data.
5. The application directs the user to the appropriate workflow.

### Alternative and Error Scenarios

- Financial information cannot be retrieved.
- The user chooses not to initialize sample data.
- The user leaves the dashboard before creating financial records.

### Expected Outcome

The user understands the available functionality and can begin using FinSight without requiring existing financial records.

### Related Requirements

FR-DASH-001, FR-UX-003, FR-UX-004, FR-DEMO-001, FR-DEMO-004.

## 5. WF-DEMO-001 — Initialize Sample Financial Data

### User Objective

Explore FinSight using representative fictional financial information.

### Preconditions

- The user is authenticated.
- The workspace is eligible for sample data initialization.

### Primary Workflow

1. The user selects the sample data initialization option.
2. The application explains that fictional financial records will be created.
3. The user confirms the action.
4. The application verifies workspace eligibility.
5. The application creates representative accounts, categories, transactions, and budgets.
6. The application refreshes affected financial information.
7. The user views the populated dashboard.

### Alternative and Error Scenarios

- The workspace already contains financial records.
- The sample data has already been initialized.
- Sample data creation fails.

Existing financial information must not be overwritten. Repeated initialization requests must not create duplicate records.

### Expected Outcome

The user can explore FinSight using isolated fictional financial information.

### Related Requirements

FR-DEMO-001 through FR-DEMO-005.

## 6. WF-ACC-001 — Create a Financial Account

### User Objective

Create a fictional financial account for recording financial activity.

### Preconditions

- The user is authenticated.
- The Accounts module is accessible.

### Primary Workflow

1. The user opens the Accounts module.
2. The user selects the option to create an account.
3. The application displays the account creation form.
4. The user enters the account name, account type, and opening balance.
5. The application displays CAD as the supported currency.
6. The user submits the form.
7. The application validates the account information.
8. The application creates the account.
9. The account appears in the account list.
10. Affected dashboard information is refreshed.

### Alternative and Error Scenarios

- Required information is missing.
- The opening balance is invalid.
- Account creation fails.

Invalid account information must not be saved.

### Expected Outcome

A new financial account is available for future transaction management.

### Related Requirements

FR-ACC-001, FR-ACC-002, FR-ACC-007, FR-DASH-010, FR-UX-007.

## 7. WF-ACC-002 — View and Manage Financial Accounts

### User Objective

Review account information and manage an account's details or status.

### Preconditions

- The user is authenticated.
- At least one financial account exists.

### Primary Workflow

1. The user opens the Accounts module.
2. The application displays available accounts and balances.
3. The user selects an account.
4. The application displays account information and associated transactions.
5. The user selects an available management action.
6. The user updates supported information or changes the account status.
7. The application validates and saves the change.
8. Affected financial information is refreshed.

### Alternative and Error Scenarios

- The selected account no longer exists.
- The user attempts to access an unauthorized account.
- The submitted account information is invalid.
- The account update fails.

Archived accounts must retain their financial history. New transactions must not be created against an archived account until it is restored.

### Expected Outcome

The financial account is successfully reviewed or updated without compromising associated financial information.

### Related Requirements

FR-ACC-002 through FR-ACC-008, FR-AUTH-006.

## 8. WF-TXN-001 — Create a Transaction

### User Objective

Record income or an expense against a financial account.

### Preconditions

- The user is authenticated.
- At least one active financial account exists.

### Primary Workflow

1. The user opens the Transactions module.
2. The user selects the option to create a transaction.
3. The application displays the transaction form.
4. The user selects income or expense.
5. The user selects an active account and an appropriate category.
6. The user enters the transaction amount, date, and description.
7. The user optionally enters notes.
8. The user submits the transaction form.
9. The application validates the transaction information.
10. The transaction is saved successfully.
11. The application recalculates affected financial information.
12. The application displays successful transaction creation feedback.

### Alternative and Error Scenarios

- No active financial account exists.
- The transaction amount is invalid.
- The selected category is incompatible with the transaction type.
- The selected account is archived or unauthorized.
- The transaction date is invalid.
- Transaction creation fails.

### Expected Outcome

The transaction is recorded, and all affected financial modules reflect the updated information.

### Related Requirements

FR-TXN-001, FR-TXN-006, FR-TXN-007, FR-TXN-012, FR-TXN-013.

## 9. WF-TXN-002 — View, Search, and Filter Transactions

### User Objective

Find and review relevant historical financial transactions.

### Preconditions

- The user is authenticated.
- The Transactions module is accessible.

### Primary Workflow

1. The user opens the Transactions module.
2. The application displays transaction history.
3. The user enters a search term or selects applicable filters.
4. The application retrieves matching transactions.
5. The application displays the filtered results.
6. The user navigates between pages when additional results exist.
7. The user selects a transaction to view its details.
8. The application displays the selected transaction information.

### Alternative and Error Scenarios

- No transactions exist.
- No transactions match the selected filters.
- The transaction retrieval request fails.
- The selected transaction is unavailable or unauthorized.

### Expected Outcome

The user can locate and review their financial transactions efficiently.

### Related Requirements

FR-TXN-002, FR-TXN-003, FR-TXN-008 through FR-TXN-011, FR-UX-004.

## 10. WF-TXN-003 — Update or Delete a Transaction

### User Objective

Correct or remove an existing financial transaction.

### Preconditions

- The user is authenticated.
- The transaction exists and belongs to the user.

### Primary Workflow

1. The user locates the desired transaction.
2. The user selects an available edit or delete action.
3. For an edit, the application displays the existing transaction information.
4. The user modifies supported transaction fields and submits the form.
5. For deletion, the application displays a confirmation prompt.
6. The user confirms the requested deletion.
7. The application validates and processes the requested operation.
8. The application updates affected financial calculations.
9. The application displays successful operation feedback.

### Alternative and Error Scenarios

- The user cancels the operation.
- Updated transaction information is invalid.
- The transaction is unavailable.
- The requested operation fails.

A cancelled operation must not change existing financial records.

### Expected Outcome

The transaction is updated or deleted, and all dependent financial information remains consistent.

### Related Requirements

FR-TXN-004, FR-TXN-005, FR-TXN-012, FR-TXN-013, FR-UX-008.

## 11. WF-DASH-001 — Review the Financial Dashboard

### User Objective

Understand the current financial position and recent financial activity.

### Preconditions

- The user is authenticated.

### Primary Workflow

1. The user opens the Dashboard module.
2. The application retrieves relevant account, transaction, and budget information.
3. The application displays account balances and financial summary metrics.
4. The application displays financial charts, recent transactions, and budget progress.
5. The user selects a supported financial period.
6. The application updates period-dependent dashboard information.
7. The user optionally navigates to a related financial module.

### Alternative and Error Scenarios

- The workspace contains no financial records.
- No transactions exist for the selected period.
- Financial information cannot be retrieved.

### Expected Outcome

The user can understand their financial position through a consolidated overview.

### Related Requirements

FR-DASH-001 through FR-DASH-010.

## 12. WF-ANL-001 — Explore Financial Analytics

### User Objective

Understand income, expenses, and spending patterns over time.

### Preconditions

- The user is authenticated.

### Primary Workflow

1. The user opens the Analytics module.
2. The application displays financial analytics.
3. The user selects a supported date range.
4. The application retrieves and aggregates relevant financial records.
5. The application updates the financial charts.
6. The user explores individual data values and spending categories.
7. The user reviews financial trends and summaries.

### Alternative and Error Scenarios

- No financial records exist.
- No records match the selected date range.
- The selected date range is invalid.
- Analytics retrieval fails.

### Expected Outcome

The user can understand financial trends and category-based spending.

### Related Requirements

FR-ANL-001 through FR-ANL-008.

## 13. WF-BUD-001 — Create a Monthly Budget

### User Objective

Establish a monthly spending limit for a particular expense category.

### Preconditions

- The user is authenticated.
- A valid expense category is available.

### Primary Workflow

1. The user opens the Budgets module.
2. The user selects the option to create a budget.
3. The application displays the budget creation form.
4. The user selects an expense category.
5. The user enters the budget amount.
6. The user selects the budget month and year.
7. The user submits the budget form.
8. The application validates the budget information.
9. The application verifies that an equivalent monthly budget does not already exist.
10. The budget is saved.
11. The application calculates actual spending and budget progress.

### Alternative and Error Scenarios

- The budget amount is invalid.
- The selected category is invalid.
- A budget already exists for the selected category and month.
- Budget creation fails.

### Expected Outcome

The user has a monthly category-based budget with accurate spending information.

### Related Requirements

FR-BUD-001, FR-BUD-005 through FR-BUD-009.

## 14. WF-BUD-002 — Monitor and Manage Budgets

### User Objective

Review spending against budget limits and manage existing budgets.

### Preconditions

- The user is authenticated.
- At least one budget exists.

### Primary Workflow

1. The user opens the Budgets module.
2. The application displays applicable budgets.
3. The user reviews allocated amounts, actual spending, remaining amounts, and progress.
4. The application identifies the current status of each budget.
5. The user optionally selects a budget to modify its details or delete it.
6. The application validates the requested change.
7. The application saves the update or processes the confirmed deletion.
8. Affected budget information is refreshed.

### Alternative and Error Scenarios

- No budgets exist for the selected period.
- The updated budget information is invalid.
- The user cancels a deletion.
- The requested operation fails.

### Expected Outcome

The user can monitor and manage budgets without modifying or deleting associated transactions.

### Related Requirements

FR-BUD-002 through FR-BUD-010.

## 15. WF-REP-001 — Review Financial Reports

### User Objective

Review financial summaries for a selected reporting period.

### Preconditions

- The user is authenticated.

### Primary Workflow

1. The user opens the Reports module.
2. The application displays supported report options.
3. The user selects a report type.
4. The user selects a supported reporting period.
5. The application retrieves and aggregates the applicable financial records.
6. The application displays the financial report.
7. The user reviews the report information.

### Alternative and Error Scenarios

- No financial records exist for the selected period.
- Invalid reporting filters are selected.
- Report generation fails.

CSV export may be introduced as an optional post-MVP enhancement.

### Expected Outcome

The user can review accurate financial reports for the selected period.

### Related Requirements

FR-REP-001 through FR-REP-005.

## 16. WF-SET-001 — Manage Application Preferences

### User Objective

Review profile information and manage supported application preferences.

### Preconditions

- The user is authenticated.

### Primary Workflow

1. The user opens the Settings module.
2. The application displays supported account information and preferences.
3. The user selects a light or dark theme.
4. The application applies the selected theme.
5. The application preserves the selected theme when the user navigates or refreshes the page.

### Alternative and Error Scenarios

- A preference cannot be applied.
- Saved preference information cannot be retrieved.

### Expected Outcome

The application reflects the user's supported preferences consistently.

### Related Requirements

FR-SET-001 through FR-SET-004.

## 17. WF-AUTH-003 — User Logout

### User Objective

Securely end the current authenticated session.

### Preconditions

- The user is authenticated.

### Primary Workflow

1. The user selects the logout option.
2. The application processes the logout request.
3. The authenticated session is terminated.
4. Previously displayed private financial information is cleared from the client session.
5. The user is redirected to a public page.
6. Subsequent requests to protected pages require authentication.

### Alternative and Error Scenarios

- The session has already expired.
- The logout request fails.

The application must not report a successful logout while the session remains valid.

### Expected Outcome

The user's authenticated session has ended, and protected financial functionality cannot be accessed without reauthentication.

### Related Requirements

FR-AUTH-003, FR-AUTH-004, FR-AUTH-005, FR-SET-005.

## 18. Shared Workflow Principles

All FinSight workflows must:

- Validate user input before processing financial operations.
- Verify authentication and authorization where required.
- Provide meaningful loading, empty, success, and error states.
- Prevent unnecessary duplicate submissions.
- Preserve existing financial records when an operation is cancelled or rejected.
- Maintain consistent financial information across dependent modules.
- Support responsive layouts and accessible interactions.

## 19. Implementation Boundaries

These workflows define expected product behavior and do not prescribe the final visual design or technical implementation.

Detailed user stories and acceptance criteria will be established separately.

Financial calculations, validation rules, session policies, and technical constraints will be defined in their corresponding specifications.
