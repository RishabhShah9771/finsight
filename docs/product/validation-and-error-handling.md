# FinSight — Edge Cases, Validation and Error Handling

## 1. Document Overview

**Product:** FinSight

**Document Version:** 1.0 (Draft)

**Related Documents:**

- [Product Requirements Document](./product-requirements.md)
- [Functional Requirements Specification](./functional-requirements.md)
- [User Journeys and Workflows](./user-journeys.md)
- [User Stories and Acceptance Criteria](./user-stories.md)
- [Financial Business Rules and Calculations](./business-rules.md)
- [Non-Functional Requirements Specification](./non-functional-requirements.md)
- [Security, Privacy and Access Requirements](./security-requirements.md)

### 1.1 Purpose

This document defines the validation requirements, boundary conditions, error-handling behavior, concurrency requirements, and recovery mechanisms required by FinSight.

The objective is to ensure that the application remains reliable, secure, accessible, and financially accurate when unexpected or unsuccessful scenarios occur.

### 1.2 Requirement Identifiers

Requirements will use the following identifier prefixes:

- VAL: Input and business validation requirements.
- EC: Edge case requirements.
- ERR: Error handling requirements.
- CON: Concurrent operation requirements.
- REC: Application recovery requirements.

These identifiers will support development planning, requirements traceability, and automated testing.

### 1.3 General Principles

FinSight must:

- Reject invalid and unauthorized operations.
- Preserve previously committed financial information.
- Communicate failures through understandable messages.
- Prevent unintended duplicate financial operations.
- Maintain consistent financial calculations.
- Avoid exposing sensitive implementation details.
- Provide appropriate recovery options.
- Distinguish unavailable information from successfully calculated zero values.

## 2. General Validation Requirements

### VAL-GEN-001 — Multi-Layer Validation

The application must validate information at appropriate architectural layers.

- Client-side validation must provide immediate user feedback.
- Server-side validation must reject invalid or untrusted requests.
- Business logic validation must enforce financial and ownership rules.
- Database constraints must preserve persistent data integrity.

Client-side validation must not replace server-side validation.

### VAL-GEN-002 — Shared Validation Architecture

Zod must be used according to the established validation architecture.

React Hook Form will support client-side form management.

Validation schemas and reusable validation logic should remain consistent across applicable client-side and server-side operations.

Server-specific authentication, authorization, and database-dependent validation must remain on the server.

### VAL-GEN-003 — Required Fields

Required fields must reject missing, null, empty, or whitespace-only values where applicable.

Numeric zero must not be incorrectly treated as a missing value when zero is permitted.

### VAL-GEN-004 — Text Normalization

Suitable non-sensitive text fields may have leading and trailing whitespace removed.

Passwords must not be silently trimmed, truncated, or otherwise modified by general text normalization.

Text normalization must not introduce inconsistent behavior between the frontend and backend.

### VAL-GEN-005 — Unsupported Input Fields

The server must reject unsupported fields in financial mutation requests.

Ownership identifiers and protected system fields must not be accepted as unrestricted user-controlled properties.

### VAL-GEN-006 — Enumeration Validation

Values representing predefined options must be validated against supported values.

Unsupported transaction types, account types, categories, statuses, and other enumerated values must be rejected.

### VAL-GEN-007 — Resource Identifier Validation

Resource identifiers must satisfy the application's identifier format.

Valid identifiers must also be checked for resource availability and ownership.

A correctly formatted identifier must not be treated as proof of authorization.

## 3. Authentication Validation

### VAL-AUTH-001 — User Name

A registration name must contain between 1 and 100 characters after applicable whitespace normalization.

Whitespace-only names must be rejected.

Names must not be unnecessarily restricted to English alphabetic characters.

### VAL-AUTH-002 — Email Address

Email addresses must satisfy the approved email validation rules.

Email addresses must not exceed 254 characters.

Account lookup and registration must use consistent email normalization according to the authentication architecture.

The application must not incorrectly assume that different email addresses belong to the same person.

### VAL-AUTH-003 — Password

Passwords must satisfy the password requirements established in the security specification.

The initial supported length is between 15 and 128 characters.

Client-side and server-side password length validation must use consistent character-counting rules.

Passwords must not be silently truncated or trimmed.

### VAL-AUTH-004 — Duplicate Registration

Registration must not create conflicting authentication records for the same normalized email identifier.

Database-backed uniqueness and approved authentication mechanisms must enforce this requirement.

Responses must minimize account enumeration risks.

### VAL-AUTH-005 — Invalid Credentials

Incorrect authentication credentials must not establish a valid session.

The application must provide appropriate generic authentication feedback.

### VAL-AUTH-006 — Expired Authentication

Protected operations must reject expired, invalid, or revoked authentication sessions.

The application must require reauthentication where appropriate.

## 4. Financial Account Validation

### VAL-ACC-001 — Account Name

A financial account name must contain between 1 and 100 characters after applicable whitespace normalization.

Empty and whitespace-only account names must be rejected.

### VAL-ACC-002 — Account Type

The selected account type must be one of the supported account types:

- Chequing.
- Savings.
- Cash.

Unsupported account types must be rejected.

### VAL-ACC-003 — Opening Balance

The opening balance must:

- Be a valid CAD monetary value.
- Contain no more than two decimal places.
- Be between negative CAD 1,000,000.00 and positive CAD 1,000,000.00, inclusive.

Zero opening balances must be accepted.

### VAL-ACC-004 — Opening Balance Modification

An opening balance may only be modified when the associated account has no transactions.

The server must verify this condition before accepting the modification.

### VAL-ACC-005 — Account Status

Account status must be either Active or Archived.

Unsupported account statuses must be rejected.

### VAL-ACC-006 — Account Ownership

Account retrieval, modification, archiving, and restoration must verify resource ownership.

Unauthorized financial accounts must not be exposed through validation responses.

### VAL-ACC-007 — Account Deletion

Permanent financial account deletion must not be supported in the MVP.

Accounts must be archived rather than permanently deleted.

### VAL-ACC-008 — Duplicate Account Names

Financial account names are descriptive labels rather than unique resource identifiers.

Users may create multiple accounts with the same descriptive name.

Each account must maintain its own unique identifier.

## 5. Transaction Validation

### VAL-TXN-001 — Transaction Type

Transactions must use one of the supported transaction types:

- Income.
- Expense.

Unsupported transaction types must be rejected.

### VAL-TXN-002 — Transaction Amount

Transaction amounts must:

- Be greater than zero.
- Contain no more than two decimal places.
- Be between CAD 0.01 and CAD 1,000,000.00, inclusive.
- Be convertible to an exact integer-cent representation.

Negative transaction amounts must be rejected.

The transaction type determines the financial direction of the amount.

### VAL-TXN-003 — Monetary Input Format

Monetary input must use an approved decimal representation.

The application must reject:

- Alphabetic input.
- Invalid decimal separators.
- Scientific notation.
- NaN and infinite numeric values.
- Unsupported currency symbols within raw monetary input.
- Values containing more than two decimal places.
- Values outside the supported monetary range.

Currency formatting may be applied separately for display.

Monetary parsing must not silently round invalid input.

### VAL-TXN-004 — Transaction Date

A transaction date must represent a valid calendar date.

Future transaction dates must be rejected using the established America/Toronto reporting calendar.

Invalid dates must not be silently normalized into different calendar dates.

### VAL-TXN-005 — Financial Account

The selected financial account must:

- Exist.
- Belong to the authenticated user.
- Be eligible for the requested transaction operation.

New transactions must not be assigned to archived accounts.

Historical transaction corrections must follow the archived account rules.

### VAL-TXN-006 — Category Compatibility

The selected financial category must exist and be compatible with the transaction type.

Income transactions must use income categories.

Expense transactions must use expense categories.

### VAL-TXN-007 — Transaction Description

A transaction description must contain between 1 and 200 characters after applicable whitespace normalization.

Descriptions must be rendered safely as text.

### VAL-TXN-008 — Transaction Notes

Transaction notes are optional.

Provided notes must not exceed 1,000 characters.

Empty notes may be treated as an absent optional value.

Notes must not permit execution of untrusted content.

### VAL-TXN-009 — Transaction Ownership

Every transaction must belong to the authenticated user.

Its associated financial account must belong to the same user.

Ownership relationships must remain valid after transaction updates.

### VAL-TXN-010 — Transaction Modification

Transaction modifications must satisfy the same applicable validation requirements as transaction creation.

The complete resulting transaction must be valid, even when only a subset of its fields is modified.

Invalid updates must preserve the previously committed transaction.

### VAL-TXN-011 — Transaction Deletion

Transaction deletion must require:

- A valid authenticated session.
- Resource ownership.
- An available transaction.
- User confirmation through the application interface.

Confirmation controls do not replace server-side authorization.

### VAL-TXN-012 — Identical Financial Transactions

Distinct transactions containing identical financial details must remain possible.

Duplicate submission prevention must not rely exclusively on comparing transaction descriptions, dates, amounts, or categories.

## 6. Budget Validation

### VAL-BUD-001 — Budget Amount

Budget amounts must be between CAD 0.01 and CAD 1,000,000.00, inclusive.

Zero and negative budget amounts must be rejected.

### VAL-BUD-002 — Budget Category

Budgets must use supported expense categories.

Income categories must not be accepted.

### VAL-BUD-003 — Budget Month and Year

Budgets must use a valid calendar month and supported calendar year.

Month values must be between 1 and 12, inclusive.

Historical, current, and future calendar months may be selected.

### VAL-BUD-004 — Budget Uniqueness

The application must prevent duplicate budgets for the same user, expense category, month, and year.

This constraint must also apply when an existing budget is modified.

### VAL-BUD-005 — Budget Ownership

Budget retrieval, modification, and deletion must verify resource ownership.

### VAL-BUD-006 — Budget Deletion

Budget deletion must require confirmation through the application interface.

Deleting a budget must not modify or delete underlying financial transactions.

### VAL-BUD-007 — Overspending

Actual spending above the allocated budget amount must be permitted.

Overspending must be represented accurately through budget utilization, remaining amount, overspending amount, and budget status.

A budget must not be treated as a payment authorization mechanism.

## 7. Search, Filtering and Pagination Validation

### VAL-FLT-001 — Search Text

Transaction search input must not exceed 200 characters.

Empty or whitespace-only search input must be treated as no active search filter.

Search text must be processed safely.

### VAL-FLT-002 — Filter Values

Transaction filters must accept only supported values and combinations.

Account filters must reference authorized financial accounts.

Category filters must respect applicable transaction type compatibility.

Invalid filter combinations must receive understandable feedback.

### VAL-FLT-003 — Date Range Validation

A custom financial date range must:

- Contain valid start and end dates.
- Have a start date that does not occur after the end date.
- Contain no more than 366 calendar days, inclusive.

Both boundary dates must be included in financial calculations.

### VAL-FLT-004 — Pagination Parameters

Pagination parameters must use valid positive integer values.

The default page number will be 1.

The default page size will be 25 records.

The maximum supported page size will be 100 records.

Invalid pagination parameters must not trigger unrestricted financial data retrieval.

### VAL-FLT-005 — Sorting Parameters

Sorting must use explicitly supported fields and directions.

The default transaction ordering must follow the established transaction ordering rules.

Unsupported sorting fields must be rejected.

### VAL-FLT-006 — Pagination Reset

Changing search criteria, filters, or page size must reset the transaction list to the first page.

The application must not retain an invalid page number after the available result set changes.

### VAL-FLT-007 — URL State Privacy

Only suitable non-sensitive filters and pagination values may be included in application URLs.

Free-text searches containing potentially private financial descriptions must not be unnecessarily exposed in browser history, shared links, or operational logs.

### VAL-FLT-008 — Empty Search Results

A successful search returning no matching records must be represented as an empty-results state.

It must not be treated as an application failure.

## 8. Financial Boundary and Edge Case Requirements

### EC-MON-001 — Zero Monetary Values

Zero must be accepted where permitted by the financial business rules.

Zero opening balances and successfully calculated zero financial totals are valid.

Zero transaction amounts and zero budget limits are invalid.

### EC-MON-002 — Monetary Input Boundaries

Validation must correctly distinguish between:

- CAD 0.00 and CAD 0.01.
- CAD 1,000,000.00 and CAD 1,000,000.01.
- Valid two-decimal amounts and invalid amounts containing additional decimal places.

### EC-MON-003 — Numeric Overflow

The application must detect and prevent numeric overflow and unsafe integer conversions.

Aggregate financial values must not become inaccurate when multiple individually valid transactions are combined.

The storage and calculation representations must support the required aggregate monetary range.

### EC-ACC-001 — Empty Account List

When no financial accounts exist, the Accounts module must display an appropriate empty state with an account creation action.

### EC-ACC-002 — Negative Account Balance

Negative financial account balances must remain valid.

An expense must not be rejected solely because it exceeds the current account balance.

### EC-ACC-003 — Archived Account Balance

Archiving an account must not remove its balance from the combined financial balance.

Historical transactions and reporting information must remain available.

### EC-ACC-004 — No Active Accounts

When all available accounts are archived or no accounts exist, transaction creation must not proceed.

The application must direct the user toward creating or restoring an eligible account.

### EC-TXN-001 — Transaction Amount Modification

Changing an existing transaction amount must replace its previous financial contribution.

The original and updated transaction amounts must not both be included in financial calculations.

### EC-TXN-002 — Transaction Type Modification

Changing a transaction from income to expense or expense to income must correctly reverse its previous financial contribution and apply its updated contribution.

The selected category must also remain compatible with the updated transaction type.

### EC-TXN-003 — Transaction Account Modification

Moving a transaction between eligible accounts must update the affected financial information for both the original and new accounts.

The transaction must not contribute to both accounts simultaneously.

### EC-TXN-004 — Transaction Date Modification

Changing a transaction date across reporting periods must update all affected period-based financial information.

This includes dashboard metrics, analytics, reports, and budgets.

### EC-TXN-005 — Transaction Category Modification

Changing an expense category must update the applicable previous and new category totals.

Affected monthly budgets must also be recalculated.

### EC-TXN-006 — Transaction Deletion

Deleting a transaction must remove its contribution from all relevant financial calculations.

Repeated requests targeting an already deleted transaction must not produce additional financial changes.

### EC-TXN-007 — Historical Corrections

Existing transactions associated with archived accounts may be corrected or deleted according to the financial business rules.

A historical correction must not create a new transaction against an archived account.

### EC-DATE-001 — Calendar Boundaries

Financial date calculations must correctly handle:

- Month-end dates.
- Year-end dates.
- Leap years.
- February 29.
- Months with different numbers of days.
- Reporting time zone boundaries.

### EC-DATE-002 — Date Range Inclusion

Transactions occurring on the exact start or end date of a selected period must be included.

Transactions immediately outside the selected period must be excluded.

### EC-DATE-003 — Empty Financial Period

When no eligible transactions exist for a selected financial period, successful financial summaries must return accurate zero values.

Current account balances must remain independent of period-based financial activity.

### EC-BUD-001 — No Budget Spending

A valid budget with no eligible expenses must display:

- Zero actual spending.
- The full budget amount as remaining.
- Zero percent utilization.
- Within Budget status.

### EC-BUD-002 — Exact Budget Thresholds

Budget status calculations must correctly handle:

- Values immediately below 80 percent.
- Exactly 80 percent.
- Values immediately below 100 percent.
- Exactly 100 percent.
- Values above 100 percent.

Rounded display percentages must not determine the authoritative budget status.

### EC-BUD-003 — Budget Overspending

When spending exceeds the budget limit:

- Remaining budget must be negative.
- Overspending amount must be positive.
- Actual utilization must remain visible above 100 percent.
- The budget must display the Exceeded status.

### EC-BUD-004 — Budget Without Transactions

A budget may exist even when no corresponding transactions have been recorded.

The absence of transactions must not invalidate the budget.

### EC-ANL-001 — Zero Expense Aggregation

Category spending percentages must not attempt division by zero when total expenses equal zero.

The application must display an appropriate empty state.

### EC-ANL-002 — Missing Trend Intervals

Financial trend charts must accurately represent intervals without financial activity.

Missing transaction activity must not result in invented financial values.

### EC-DEMO-001 — Non-Empty Workspace

Sample data initialization must be rejected when existing financial records make the workspace ineligible.

Existing financial data must not be overwritten.

### EC-DEMO-002 — Repeated Initialization

Repeated sample data initialization requests must not create duplicate financial records.

Previously completed sample initialization must be identifiable even if generated financial records are subsequently modified or removed.

### EC-DEMO-003 — Partial Initialization Failure

If sample data initialization fails, the workspace must not contain partially initialized financial records.

The operation must be rolled back where applicable.

## 9. Concurrent Operation Requirements

### CON-001 — Duplicate Form Submissions

Relevant form submission controls must prevent unnecessary repeated submissions while an operation is in progress.

Client-side submission prevention must be supported by server-side integrity controls.

### CON-002 — Financial Mutation Idempotency

Retry-sensitive financial creation operations must support appropriate idempotency mechanisms.

Repeating the same logical operation must not unintentionally create additional financial records.

An intentionally initiated new operation must remain possible even when its financial details match an existing record.

Idempotency identifiers must be appropriately scoped to the authenticated user and operation.

Reusing an identifier with conflicting request information must be rejected.

### CON-003 — Concurrent Budget Creation

When simultaneous requests attempt to create the same monthly category budget, at most one budget may be created.

Database-backed uniqueness must enforce this requirement.

The unsuccessful conflicting operation must receive appropriate feedback.

### CON-004 — Concurrent Sample Data Initialization

Simultaneous sample initialization requests must not create duplicate datasets or partially initialized financial workspaces.

Workspace eligibility and initialization integrity must be enforced within an appropriate atomic operation.

### CON-005 — Concurrent Account Archiving

If an account is archived while another operation attempts to create a transaction against it, the resulting data must remain consistent with account eligibility rules.

A transaction must not be accepted after the account becomes ineligible for new activity.

### CON-006 — Concurrent Transaction Modification

When the same transaction is modified through different sessions or browser tabs, the application must prevent undetected conflicting updates.

A suitable conflict detection or versioning strategy must be selected during implementation.

Conflicting changes must not silently overwrite newer committed financial information.

### CON-007 — Concurrent Resource Deletion

When a resource is deleted while another operation attempts to access or update it, the application must handle the unavailable resource safely.

The operation must not recreate deleted financial information unintentionally.

### CON-008 — Concurrent Opening Balance Modification

The application must prevent an opening balance modification from violating account rules when a transaction is created concurrently.

Account eligibility and associated transaction conditions must be verified within an appropriate concurrency-safe operation.

### CON-009 — Atomic Financial Operations

Operations involving dependent database changes must complete successfully together or be rolled back.

Partially committed financial changes must not be reported as successful operations.

## 10. Error Classification

### ERR-001 — Error Categories

The application must distinguish between:

- Validation errors.
- Authentication errors.
- Authorization errors.
- Resource-not-found errors.
- Business rule conflicts.
- Concurrent operation conflicts.
- Rate-limit errors.
- Network errors.
- Database errors.
- Unexpected application errors.

### ERR-002 — REST Error Status Codes

REST APIs must use consistent HTTP response status codes.

| Status Code | Application Meaning                         |
| ----------- | ------------------------------------------- |
| 400         | Invalid request or input                    |
| 401         | Authentication required or invalid session  |
| 403         | Authenticated operation not permitted       |
| 404         | Resource unavailable or not accessible      |
| 409         | Resource conflict or business rule conflict |
| 429         | Request rate limit exceeded                 |
| 500         | Unexpected server failure                   |
| 503         | Service temporarily unavailable             |

Resource-level ownership failures must follow the established security policy for consistent resource-not-found responses.

GraphQL operations must communicate equivalent application error categories using appropriate GraphQL conventions.

### ERR-003 — Consistent Application Error Structure

Application errors must provide a consistent internal and external classification.

Where appropriate, error responses should contain:

- A stable application error code.
- A safe user-facing message.
- Relevant field-level validation errors.
- An optional request correlation identifier.

Internal diagnostic information must not be exposed unnecessarily.

### ERR-004 — Field-Level Validation Feedback

Validation errors associated with specific form fields must be displayed near the corresponding controls.

Validation messages must describe the problem and provide suitable correction guidance.

### ERR-005 — Form-Level Error Feedback

Errors affecting an entire form or operation must be displayed in an appropriate form-level message.

The application must not incorrectly associate server-wide failures with an individual form field.

### ERR-006 — Safe Error Messages

Production error messages must not expose:

- Stack traces.
- Database queries.
- Authentication secrets.
- Password information.
- Internal infrastructure details.
- Unauthorized financial information.

### ERR-007 — Accessible Error Feedback

Error messages must be accessible to assistive technologies.

Errors must not be communicated exclusively through color.

Important validation and operational feedback must use appropriate semantic and accessible mechanisms.

### ERR-008 — Rate-Limit Feedback

When rate limits are exceeded, the application must communicate that the request cannot currently be processed.

Retry timing should be communicated where available and appropriate.

Automatic retries must respect applicable server-provided retry restrictions.

### ERR-009 — Missing Resources

When a requested financial resource is unavailable, the application must display an appropriate resource-not-found state.

The user should be able to navigate back to an available application area.

### ERR-010 — Unexpected Application Errors

Unexpected application errors must produce a safe and understandable error state.

Where appropriate, the application should provide a retry action or navigation to a stable application page.

## 11. Recovery and Network Failure Requirements

### REC-001 — Network Connectivity Failure

The application must provide appropriate feedback when network connectivity prevents an operation from completing.

A network failure must not automatically be interpreted as proof that a submitted financial mutation was unsuccessful.

### REC-002 — Safe Retrieval Retry

Recoverable financial data retrieval failures may support controlled automatic or manual retries.

Retry attempts must use appropriate limits and delays.

Authentication, authorization, and permanent validation failures must not be retried indefinitely.

### REC-003 — Safe Mutation Retry

Financial mutations must not be blindly retried when their previous execution outcome is uncertain.

The application must verify the operation outcome or use an appropriate idempotency mechanism before retrying.

### REC-004 — Uncertain Financial Operation Outcome

If a request times out or the response is lost after a financial mutation is submitted, the application must communicate that the operation outcome could not be confirmed.

The application must attempt to reconcile the operation with authoritative server-side information.

It must not incorrectly report confirmed success or confirmed failure before the outcome is known.

### REC-005 — Form Input Preservation

Recoverable validation and operational failures should preserve suitable non-sensitive form input.

Passwords and other sensitive information must not be persisted insecurely.

### REC-006 — Failed Financial Mutations

A confirmed rejected or rolled-back financial mutation must not change previously committed financial information.

The application must not retain incorrect optimistic financial values.

### REC-007 — Post-Mutation Refresh Failure

If a financial mutation succeeds but subsequent data retrieval fails, the application must distinguish the successful mutation from the unsuccessful refresh.

The user must not be encouraged to repeat a financial operation that has already succeeded.

Affected financial information must be marked as potentially stale until refreshed successfully.

### REC-008 — Session Expiration During an Operation

If a session expires during an operation, the application must follow the established authentication and session cleanup policies.

The operation outcome must be reconciled safely where necessary.

Private financial information must not remain exposed after session invalidation.

### REC-009 — Error Isolation

A failure affecting an individual chart, report, or financial data section should not unnecessarily prevent access to unrelated available functionality.

Error boundaries and section-specific error handling may support this requirement.

### REC-010 — Offline Application Boundary

Full offline functionality is not required for the MVP.

The application must not silently queue financial mutations for later execution while offline.

Users must receive understandable connectivity and recovery feedback.

## 12. Application Error Message Catalog

The following messages establish initial user-facing wording.

| Scenario                           | Proposed Message                                                                                   |
| ---------------------------------- | -------------------------------------------------------------------------------------------------- |
| Invalid transaction amount         | Enter an amount between CAD 0.01 and CAD 1,000,000.00.                                             |
| Invalid decimal precision          | Enter an amount with no more than two decimal places.                                              |
| Missing transaction description    | Enter a transaction description.                                                                   |
| Future transaction date            | Transaction dates cannot be in the future.                                                         |
| No active accounts                 | Create or restore an active account before adding a transaction.                                   |
| Ineligible account                 | This account is no longer available for the requested transaction operation.                       |
| Invalid category                   | Select a category that matches the transaction type.                                               |
| Duplicate budget                   | A budget already exists for this category and month.                                               |
| Invalid reporting period           | Select a valid date range of no more than 366 calendar days.                                       |
| Invalid credentials                | Invalid email address or password.                                                                 |
| Expired session                    | Your session has expired. Please log in again.                                                     |
| Unavailable resource               | The requested resource could not be found.                                                         |
| Conflicting update                 | This record has changed. Refresh its information before trying again.                              |
| Network failure                    | Unable to connect. Check your connection and try again when appropriate.                           |
| Unconfirmed transaction outcome    | We could not confirm whether your transaction was saved. Check its status before submitting again. |
| Temporary rate limit               | Too many requests. Please try again later.                                                         |
| Successful save but failed refresh | Your changes were saved, but the latest financial information could not be loaded.                 |
| Unexpected failure                 | Something went wrong. Please try again when appropriate.                                           |
| No matching transactions           | No transactions match your selected filters.                                                       |
| Ineligible sample initialization   | Sample data cannot be initialized in this workspace.                                               |

Final error wording must remain consistent, accessible, and appropriate for the application context.

## 13. Edge Case Verification Matrix

The following scenarios must be included in applicable automated or manual verification.

| Scenario                                                   | Expected Result                                      |
| ---------------------------------------------------------- | ---------------------------------------------------- |
| Transaction amount is zero                                 | Reject                                               |
| Transaction amount is CAD 0.01                             | Accept                                               |
| Transaction amount is negative                             | Reject                                               |
| Transaction amount is CAD 1,000,000.00                     | Accept                                               |
| Transaction amount exceeds the maximum                     | Reject                                               |
| Monetary input has three decimal places                    | Reject without rounding                              |
| Opening balance is zero                                    | Accept                                               |
| Opening balance is negative and within limits              | Accept                                               |
| Expense exceeds account balance                            | Accept and display the negative balance              |
| Transaction uses an archived account for new activity      | Reject                                               |
| Transaction references another user's account              | Reject without exposing the resource                 |
| Historical transaction on an archived account is corrected | Accept when authorized and otherwise valid           |
| Opening balance is edited after transactions exist         | Reject                                               |
| Future transaction date                                    | Reject                                               |
| February 29 in a valid leap year                           | Accept when within applicable date rules             |
| February 29 in a non-leap year                             | Reject                                               |
| Reporting range contains exactly 366 days                  | Accept                                               |
| Reporting range contains 367 days                          | Reject                                               |
| Reporting start date occurs after end date                 | Reject                                               |
| Budget amount is zero                                      | Reject                                               |
| Budget utilization is exactly 80 percent                   | Approaching Limit                                    |
| Budget utilization is exactly 100 percent                  | Limit Reached                                        |
| Budget utilization exceeds 100 percent                     | Exceeded                                             |
| Duplicate monthly budget                                   | Reject the conflicting creation                      |
| Two simultaneous equivalent budget requests                | Create at most one budget                            |
| Repeated logical transaction submission                    | Create at most one transaction                       |
| Intentionally separate identical transactions              | Accept as distinct records                           |
| Conflicting transaction modification                       | Detect conflict and preserve committed data          |
| Failed sample data initialization                          | No partially initialized records                     |
| Repeated sample data initialization                        | No duplicate datasets                                |
| Successful mutation followed by refresh failure            | Report successful mutation and stale data separately |
| Mutation response is lost                                  | Reconcile outcome before retrying                    |
| Expired authentication session                             | Reject protected access                              |
| Unauthorized resource identifier                           | Return a safe resource-not-found response            |
| Successful retrieval with no records                       | Display empty state                                  |
| Failed financial retrieval                                 | Display error state rather than a fabricated zero    |

## 14. Verification Requirements

Validation and error handling verification must include:

- Unit tests for monetary parsing and financial boundary conditions.
- Unit tests for date and budget calculations.
- Component tests for form validation and accessible error feedback.
- API integration tests for invalid and unauthorized requests.
- Database integration tests for uniqueness and concurrency constraints.
- End-to-end tests for unsuccessful user workflows.
- Network failure and recovery scenarios.
- Session expiration and client-state cleanup scenarios.
- Verification of safe production error responses.

Testing must cover successful, unsuccessful, boundary, and concurrent operation scenarios.

## 15. Implementation Boundaries

This document defines expected application behavior and validation requirements.

Zod schemas, monetary parsing utilities, form validation, application error classes, API response structures, concurrency controls, and recovery mechanisms will be implemented during the appropriate development phases.

Technical decisions involving transaction isolation, idempotency storage, optimistic concurrency control, and request reconciliation must be verified against the selected application architecture.

New implementation decisions must remain consistent with the established financial business rules, security requirements, and functional requirements.

Changes to validation limits or error-handling requirements must be documented and reflected in the affected acceptance criteria and tests.
