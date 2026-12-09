# FinSight — Financial Business Rules and Calculations

## 1. Document Overview

**Product:** FinSight

**Document Version:** 1.0 (Draft)

**Related Documents:**

- [Product Requirements Document](./product-requirements.md)
- [Functional Requirements Specification](./functional-requirements.md)
- [User Stories and Acceptance Criteria](./user-stories.md)

### 1.1 Purpose

This document defines the financial business rules, monetary constraints, calculation methods, and data consistency requirements of FinSight.

All application modules must follow these rules to ensure that financial information remains accurate, consistent, predictable, and verifiable.

### 1.2 Business Rule Identifiers

Each business rule has a unique identifier using the following structure:

BR-MODULE-NUMBER

These identifiers will support implementation, testing, and requirements traceability.

## 2. Currency and Monetary Rules

### BR-MON-001 — Supported Currency

Canadian Dollars (CAD) will be the only supported currency in the MVP.

Currency conversion and exchange rate calculations are excluded from the MVP.

### BR-MON-002 — Monetary Representation

All persisted monetary amounts must be represented as integer cents.

Examples:

| Monetary Amount | Stored Value |
| --------------- | -----------: |
| CAD 0.01        |            1 |
| CAD 10.99       |         1099 |
| CAD 250.50      |        25050 |
| CAD 1,000.00    |       100000 |

Floating-point dollar values must not be used as the authoritative representation of financial amounts.

### BR-MON-003 — Monetary Precision

The application must support a maximum of two decimal places for CAD monetary input.

Values containing additional decimal places must be rejected rather than silently rounded.

Monetary input must be converted to integer cents using exact decimal parsing.

### BR-MON-004 — Monetary Input Limits

Individual transaction amounts and budget limits must be between CAD 0.01 and CAD 1,000,000.00, inclusive.

Opening account balances must be between negative CAD 1,000,000.00 and positive CAD 1,000,000.00, inclusive.

An opening account balance of zero is permitted.

These limits are application-specific MVP constraints.

### BR-MON-005 — Financial Arithmetic

Financial additions and subtractions must be performed using integer cents or another exact integer representation.

Calculated monetary values must remain within the supported numeric range.

Unsafe numeric conversions, overflow, truncation, and silent precision loss must be prevented.

### BR-MON-006 — Currency Display

Financial values must be displayed using consistent CAD currency formatting.

Amounts must display two decimal places where monetary precision is required.

Negative and zero values must be represented accurately.

### BR-MON-007 — Authoritative Financial Values

Financial records stored by the application will be the authoritative source of monetary information.

Displayed values, cached information, and graphical representations must not become independent sources of financial truth.

## 3. Financial Account Rules

### BR-ACC-001 — Account Ownership

Every financial account must belong to an authenticated user.

A user must not be able to create or modify an account on behalf of another user without authorization.

### BR-ACC-002 — Supported Account Types

The MVP will support the following fictional account types:

- Chequing account.
- Savings account.
- Cash account.

Credit facilities, loans, and liability-specific accounting are excluded from the initial account model.

### BR-ACC-003 — Opening Balance

Every financial account must have an opening balance.

The opening balance represents the account's starting financial position before the transactions recorded in FinSight.

An opening balance must not be treated as income or included in income and expense reports.

The opening balance may be modified only when the account has no associated transactions.

### BR-ACC-004 — Current Account Balance

The current account balance must be calculated using the following formula:

Current Balance = Opening Balance + Total Account Income - Total Account Expenses

Only successfully saved transactions associated with the account may contribute to the calculation.

### BR-ACC-005 — Negative Account Balances

Account balances are permitted to become negative.

Because FinSight records fictional financial activity, an expense must not be rejected solely because its amount exceeds the current account balance.

Negative balances must be clearly displayed.

FinSight does not provide payment processing or real overdraft services.

### BR-ACC-006 — Account Status

Every financial account must have one of the following statuses:

- Active.
- Archived.

Active accounts are available for new financial transactions.

Archived accounts are not available for new transactions.

### BR-ACC-007 — Archived Account History

Archiving an account must preserve its financial records and current balance.

Transactions associated with archived accounts must remain available for historical reporting.

Existing historical transactions may be corrected or deleted according to the standard authorization and validation rules.

New transactions must not be assigned to archived accounts.

### BR-ACC-008 — Account Restoration

A restored account must return to active status.

Existing account balances and associated transaction history must remain intact.

### BR-ACC-009 — Account Deletion

Permanent deletion of financial accounts is excluded from the MVP.

Account archiving will be used to preserve financial history and prevent unintended loss of associated information.

### BR-ACC-010 — Account Balance Overview

The dashboard's combined current balance must include all financial accounts belonging to the user, including archived accounts.

Archiving an account must not artificially increase or decrease the user's combined financial balance.

The account overview must clearly identify the inclusion of archived accounts.

## 4. Transaction Rules

### BR-TXN-001 — Supported Transaction Types

The MVP will support:

- Income.
- Expense.

Account-to-account transfers, investment transactions, and automated recurring transactions are excluded from the MVP.

### BR-TXN-002 — Transaction Amount

Transaction amounts must be greater than zero and satisfy the monetary input limits.

The transaction type determines whether the amount increases or decreases the associated account balance.

Negative transaction amounts must not be accepted.

### BR-TXN-003 — Transaction Ownership

Every transaction must belong to an authenticated user.

Its associated financial account must belong to the same user.

### BR-TXN-004 — Account Eligibility

New transactions must be associated with active financial accounts.

Existing transactions must not be reassigned to an archived account.

An existing transaction already associated with an archived account may retain that association during a historical correction.

### BR-TXN-005 — Required Transaction Information

A transaction must contain:

- Transaction type.
- Monetary amount.
- Transaction date.
- Financial account.
- Financial category.
- Description.

Additional notes are optional.

### BR-TXN-006 — Income Transactions

Income transactions must increase the balance of their associated financial account.

Example:

Starting Balance = CAD 1,000.00

Income = CAD 500.00

Updated Balance = CAD 1,500.00

### BR-TXN-007 — Expense Transactions

Expense transactions must decrease the balance of their associated financial account.

Example:

Starting Balance = CAD 1,000.00

Expense = CAD 250.00

Updated Balance = CAD 750.00

### BR-TXN-008 — Transaction Modification

When a transaction is modified, all affected financial calculations must reflect the updated transaction rather than continuing to include its previous values.

Changes to the amount, type, date, category, or account may affect multiple financial modules.

When a transaction changes accounts, the balances of both affected accounts must remain accurate.

### BR-TXN-009 — Transaction Deletion

When a transaction is successfully deleted, it must no longer contribute to account balances, financial summaries, analytics, budgets, or reports.

Deleting an expense removes its negative contribution to an account balance.

Deleting income removes its positive contribution to an account balance.

### BR-TXN-010 — Transaction Ordering

Transactions must be ordered by transaction date in descending order by default.

Transactions with identical dates must use a stable secondary ordering based on creation time and, when necessary, a unique identifier.

### BR-TXN-011 — Transaction Submission Integrity

Repeated or duplicate submissions must not unintentionally create multiple financial records.

Distinct transactions with identical financial details must remain possible when intentionally created by the user.

### BR-TXN-012 — Transaction Date

Transactions must use a valid calendar date.

Future-dated transactions are not supported in the MVP.

Historical transactions may be recorded to represent previously completed fictional financial activity.

## 5. Financial Category Rules

### BR-CAT-001 — Category Classification

Financial categories must be classified as either income categories or expense categories.

### BR-CAT-002 — Income Categories

The initial income categories will include:

- Salary.
- Freelance income.
- Business income.
- Gifts received.
- Other income.

### BR-CAT-003 — Expense Categories

The initial expense categories will include:

- Housing.
- Groceries.
- Transportation.
- Utilities.
- Dining.
- Shopping.
- Entertainment.
- Education.
- Healthcare.
- Other expenses.

### BR-CAT-004 — Category Compatibility

Income transactions must use income categories.

Expense transactions must use expense categories.

Categories must be validated against the selected transaction type.

### BR-CAT-005 — Budget Category Eligibility

Only expense categories may be used when creating budgets.

### BR-CAT-006 — Category Management Boundary

The MVP will use predefined financial categories.

User-created categories may be introduced as a separately evaluated enhancement.

## 6. Financial Period and Date Rules

### BR-DATE-001 — Financial Transaction Dates

Financial transaction dates represent calendar dates rather than precise timestamps.

Dates must use a consistent date-only representation such as YYYY-MM-DD.

Creation and modification timestamps may be maintained separately for technical purposes.

### BR-DATE-002 — Application Time Zone

The MVP will use America/Toronto as its reporting calendar time zone.

Calendar calculations, including the current date, current month, and monthly reporting boundaries, must use this reporting time zone consistently.

### BR-DATE-003 — Supported Financial Periods

Dashboard, analytics, and reporting functionality will support:

- Current calendar month.
- Previous calendar month.
- Custom date ranges.

The current calendar month will be the default financial period.

A custom financial reporting range must contain no more than 366 calendar days.

### BR-DATE-004 — Date Range Boundaries

Date ranges must include both the starting and ending calendar dates.

The start date must not occur after the end date.

Transactions outside the selected period must be excluded from period-based calculations.

### BR-DATE-005 — Monthly Boundaries

Monthly calculations must use the first and last calendar days of the selected month.

The application must correctly handle:

- Different month lengths.
- Leap years.
- Year transitions.
- Time zone boundaries.

### BR-DATE-006 — Current Balance Versus Financial Period

Current account balances must reflect all successfully saved transactions associated with the applicable accounts.

Changing a dashboard reporting period must not change the current account balance calculation.

Income, expenses, net cash flow, and other period-dependent metrics must reflect the selected period.

### BR-DATE-007 — Financial Time Intervals

Financial trend visualizations must group transactions using consistent calendar intervals.

Daily grouping will be used for selected ranges of up to 31 calendar days.

Monthly grouping will be used for longer selected ranges.

Intervals without financial activity must be represented accurately without fabricating financial values.

## 7. Financial Dashboard Rules

### BR-DASH-001 — Combined Current Balance

Combined Current Balance = Sum of All Included Account Balances

### BR-DASH-002 — Total Income

Total Income = Sum of Eligible Income Transactions Within the Selected Period

Opening balances must not be included.

### BR-DASH-003 — Total Expenses

Total Expenses = Sum of Eligible Expense Transactions Within the Selected Period

Expenses will be displayed as positive spending totals.

### BR-DASH-004 — Net Cash Flow

Net Cash Flow = Total Income - Total Expenses

A positive result indicates that income exceeds expenses.

A negative result indicates that expenses exceed income.

A zero result indicates that recorded income and expenses are equal.

### BR-DASH-005 — Recent Transactions

The dashboard will display up to five recent transactions.

Recent transactions will be selected using the standard transaction ordering rules, independently of the financial summary period.

### BR-DASH-006 — Empty Financial Data

Successfully calculated totals must equal zero when no eligible financial records exist.

A failed request must not be represented as a successfully calculated zero balance.

### BR-DASH-007 — Dashboard Synchronization

Successful changes to financial accounts, transactions, and budgets must be reflected in affected dashboard information.

## 8. Financial Analytics Rules

### BR-ANL-001 — Income Aggregation

Income analytics must include only eligible income transactions belonging to the authenticated user within the selected period.

### BR-ANL-002 — Expense Aggregation

Expense analytics must include only eligible expense transactions belonging to the authenticated user within the selected period.

### BR-ANL-003 — Category Aggregation

Category totals must be calculated by grouping eligible transactions according to their financial categories.

The sum of all eligible expense category totals must equal the total eligible expenses.

### BR-ANL-004 — Category Spending Percentage

Category Spending Percentage = Category Expenses / Total Expenses x 100

If total expenses equal zero, the application must display an appropriate empty state rather than attempting division by zero.

### BR-ANL-005 — Financial Trend Consistency

Income and expense trends must use the same transaction data, period boundaries, and monetary calculation rules as corresponding financial summaries.

### BR-ANL-006 — Percentage Display Precision

Calculated percentages may be rounded to one decimal place for display.

Display rounding must not modify stored monetary information or authoritative calculations.

Displayed category percentages may not sum to exactly 100 percent because of independent rounding.

## 9. Budget Rules

### BR-BUD-001 — Budget Period

The MVP will support calendar-month budgets.

Budgets must be associated with a valid month and year.

Historical months, the current month, and future calendar months may be selected for budget planning and review.

### BR-BUD-002 — Budget Amount

A budget amount must be greater than zero and satisfy the monetary input limits.

### BR-BUD-003 — Budget Uniqueness

Only one budget may exist for the same user, expense category, month, and year.

Different users may create budgets for the same category and period.

### BR-BUD-004 — Actual Budget Spending

Actual Spending = Sum of Eligible Expense Transactions for the Budget Category and Calendar Month

Income transactions must not contribute to budget spending.

Expenses from all applicable user-owned accounts, including archived accounts, must be included.

### BR-BUD-005 — Remaining Budget

Remaining Budget = Budget Amount - Actual Spending

A positive value represents the remaining budget amount.

A zero value represents a fully utilized budget.

A negative value represents spending beyond the budget limit.

### BR-BUD-006 — Overspending Amount

Overspending Amount = Maximum of Zero or Actual Spending Minus Budget Amount

### BR-BUD-007 — Budget Utilization

Budget Utilization = Actual Spending / Budget Amount x 100

Because budget amounts must be greater than zero, valid budgets must not result in division by zero.

### BR-BUD-008 — Budget Status

Budget status will be determined using the following thresholds:

| Utilization                               | Status            |
| ----------------------------------------- | ----------------- |
| Below 80 percent                          | Within Budget     |
| At least 80 percent but below 100 percent | Approaching Limit |
| Exactly 100 percent                       | Limit Reached     |
| Above 100 percent                         | Exceeded          |

Status calculation must use the underlying monetary values or exact ratio comparisons rather than rounded display percentages.

### BR-BUD-009 — Budget Progress Display

Budget utilization above 100 percent must remain visible numerically.

A visual progress bar may be capped at 100 percent while the actual utilization and overspending amount remain clearly displayed.

Budget status must not depend exclusively on color.

### BR-BUD-010 — Budget Transactions

Creating, updating, or deleting relevant expense transactions must update the applicable budget calculations.

Changing a transaction's category or date must update both the previously affected budget and the newly affected budget, where applicable.

### BR-BUD-011 — Budget Modification

Updating a budget must recalculate its utilization, remaining amount, and status.

Any modification to its category or period must preserve budget uniqueness.

### BR-BUD-012 — Budget Deletion

Deleting a budget must not delete or modify any underlying financial transactions.

### BR-BUD-013 — Budget Carryover

Unused budget amounts must not automatically carry forward into subsequent months.

Every monthly budget must be calculated independently.

## 10. Financial Reporting Rules

### BR-REP-001 — Report Ownership

Financial reports must include only records belonging to the authenticated user.

### BR-REP-002 — Reporting Period

Reports must include only financial transactions applicable to the selected reporting period.

### BR-REP-003 — Financial Summary Calculations

Financial summaries must use the established income, expense, and net cash flow formulas.

### BR-REP-004 — Category Report Calculations

Category-based reports must use the same aggregation rules as financial analytics.

### BR-REP-005 — Report Consistency

Equivalent financial metrics calculated for the same records and period must produce identical underlying monetary results across Dashboard, Analytics, and Reports.

### BR-REP-006 — Report Export

If the optional CSV export feature is implemented, exported financial values must match the applicable report and reporting period.

Exported records must not include unauthorized financial information.

## 11. Financial Data Consistency Rules

### BR-DATA-001 — Single Source of Truth

Persisted financial accounts, opening balances, transactions, and budget definitions must serve as the authoritative financial records.

Derived financial metrics must be calculated from these records using consistent business rules.

### BR-DATA-002 — Financial Calculation Consistency

Equivalent calculations must use shared financial business logic.

Different application modules must not independently implement conflicting calculation rules.

### BR-DATA-003 — Server-Side Validation

All financial operations must be validated on the server before they are accepted.

Client-side validation improves user experience but must not replace server-side validation.

### BR-DATA-004 — Operation Atomicity

Financial operations involving multiple dependent database changes must complete successfully as a single logical operation or be rolled back.

Partially completed financial changes must not be treated as successful operations.

### BR-DATA-005 — Financial Synchronization

After successful financial mutations, affected application data must be refreshed or reconciled using the latest authoritative records.

### BR-DATA-006 — Failed Financial Operations

Failed or rejected financial operations must preserve previously committed financial records.

### BR-DATA-007 — Concurrent Financial Operations

The application must account for simultaneous financial operations and prevent invalid or inconsistent records.

Database-backed constraints must enforce critical ownership, relationship, and uniqueness requirements where applicable.

## 12. Demonstration Data Rules

### BR-DEMO-001 — Fictional Data Only

Demonstration data must contain exclusively fictional financial information.

### BR-DEMO-002 — Representative Data

Sample data must include valid account balances, income transactions, expense transactions, financial categories, and budgets.

Sample transaction dates must comply with the transaction date rules.

### BR-DEMO-003 — Sample Workspace Isolation

Sample data must belong to the authenticated workspace for which it is initialized.

### BR-DEMO-004 — Initialization Eligibility

Sample data must only be initialized when the financial workspace is eligible and contains no existing financial records.

### BR-DEMO-005 — Initialization Integrity

Sample data initialization must be atomic and must not create duplicate records when equivalent initialization requests are repeated.

## 13. Financial Calculation Verification Examples

### Example 1 — Current Account Balance

- Opening balance: CAD 1,000.00
- Income: CAD 500.00
- Expenses: CAD 250.00

Expected current balance: CAD 1,250.00

### Example 2 — Net Cash Flow

- Total income: CAD 4,000.00
- Total expenses: CAD 2,500.00

Expected net cash flow: CAD 1,500.00

### Example 3 — Updated Expense Transaction

- Opening balance: CAD 1,000.00
- Original expense: CAD 100.00
- Updated expense: CAD 150.00

Expected current balance: CAD 850.00

### Example 4 — Deleted Expense Transaction

- Opening balance: CAD 1,000.00
- Original expense: CAD 150.00
- Expense successfully deleted.

Expected current balance: CAD 1,000.00

### Example 5 — Budget Within Limit

- Budget amount: CAD 500.00
- Actual spending: CAD 300.00
- Remaining budget: CAD 200.00
- Utilization: 60 percent
- Status: Within Budget

### Example 6 — Budget Approaching Limit

- Budget amount: CAD 500.00
- Actual spending: CAD 425.00
- Remaining budget: CAD 75.00
- Utilization: 85 percent
- Status: Approaching Limit

### Example 7 — Budget Limit Reached

- Budget amount: CAD 500.00
- Actual spending: CAD 500.00
- Remaining budget: CAD 0.00
- Utilization: 100 percent
- Status: Limit Reached

### Example 8 — Budget Exceeded

- Budget amount: CAD 500.00
- Actual spending: CAD 600.00
- Remaining budget: Negative CAD 100.00
- Overspending amount: CAD 100.00
- Utilization: 120 percent
- Status: Exceeded

## 14. Implementation Boundaries

This document defines the financial logic required by FinSight.

Database schemas, monetary parsing utilities, shared financial calculation functions, API validation schemas, and automated tests will be implemented during the appropriate development phases.

Changes to these business rules must be documented and reflected in the affected requirements, acceptance criteria, and tests.
