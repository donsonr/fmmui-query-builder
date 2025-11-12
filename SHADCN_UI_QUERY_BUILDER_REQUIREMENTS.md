# Query Builder Application - Requirements Document

**Version:** 1.0  
**Date:** 2024  
**Document Type:** Functional & Technical Requirements  
**Target Audience:** Developers, QA Engineers, Product Managers

---

## Table of Contents

1. [Overview](#1-overview)
2. [Functional Requirements](#2-functional-requirements)
3. [UI/UX Requirements](#3-uiux-requirements)
4. [Technical Requirements](#4-technical-requirements)
5. [Validation Rules](#5-validation-rules)
6. [Performance Limitations](#6-performance-limitations)
7. [Security Requirements](#7-security-requirements)
8. [Accessibility Requirements](#8-accessibility-requirements)
9. [Data Structures](#9-data-structures)
10. [Component Specifications](#10-component-specifications)
11. [Error Handling](#11-error-handling)
12. [Testing Requirements](#12-testing-requirements)

---

## 1. Overview

### 1.1 Purpose
The Query Builder is a React-based web application that allows users to build complex SQL queries through an intuitive visual interface. Users can create filter conditions, group them logically, and generate SQL queries without writing code.

### 1.2 Key Features
- Visual query building with drag-and-drop-like interface
- Support for multiple data types (text, number, date, dropdown)
- Logical grouping with parentheses
- Copy/paste functionality for conditions
- SQL query generation and preview
- Filter name management
- Archive data inclusion toggle
- Real-time SQL generation

### 1.3 Technology Stack
- **Framework:** React 18+
- **UI Library:** Material UI (MUI) v5+
- **State Management:** React Hooks (useState, useRef, useCallback, useMemo)
- **Utilities:** DOMPurify (XSS prevention), date-fns (date handling)
- **Build Tool:** Webpack/Babel
- **Testing:** Jest, React Testing Library

---

## 2. Functional Requirements

### 2.1 Condition Management

#### 2.1.1 Add Condition
- **FR-1.1:** Users must be able to add new conditions to the query builder
- **FR-1.2:** Each condition starts as an empty row with default values:
  - Object: Empty (first dropdown)
  - Column: Empty (second dropdown)
  - Operator: '=' (default)
  - Value: Empty
  - Grouping: 'AND' (default)
  - isSelected: false
- **FR-1.3:** New conditions receive a unique ID generated via `getUniqueId()`
- **FR-1.4:** Maximum of 100 conditions allowed (`MAX_CONDITIONS = 100`)
- **FR-1.5:** Add button must be always enabled
- **FR-1.6:** Keyboard shortcut: `Ctrl/Cmd + A` to add condition

#### 2.1.2 Delete Condition
- **FR-2.1:** Users must be able to delete selected conditions
- **FR-2.2:** Delete button is enabled only when at least one condition is selected
- **FR-2.3:** Keyboard shortcut: `Delete` or `Backspace` when conditions are selected
- **FR-2.4:** Deleting a condition removes it from the conditions array
- **FR-2.5:** Deleting a condition also removes associated groups that reference it
- **FR-2.6:** Visual feedback: Selected rows are highlighted in blue (`rgb(239 246 255)`)

#### 2.1.3 Select Condition
- **FR-3.1:** Users can select/deselect conditions via checkbox in the first column
- **FR-3.2:** Checkbox is disabled if the condition row is incomplete
- **FR-3.3:** Multiple conditions can be selected simultaneously
- **FR-3.4:** Selected state is stored in `condition.isSelected` property
- **FR-3.5:** Keyboard shortcut: `Space` key to toggle selection when row is focused

### 2.2 Copy/Paste Functionality

#### 2.2.1 Copy Conditions
- **FR-4.1:** Users can copy selected conditions to clipboard
- **FR-4.2:** Copy button is enabled only when:
  - At least one condition is selected
  - All selected conditions are complete
- **FR-4.3:** Keyboard shortcut: `Ctrl/Cmd + C` when conditions are selected
- **FR-4.4:** Visual feedback: Copy notification appears ("X row(s) copied")
- **FR-4.5:** Maximum of 50 conditions can be copied at once (`MAX_PASTE_CONDITIONS = 50`)
- **FR-4.6:** Copy operation stores conditions in internal clipboard state

#### 2.2.2 Paste Conditions
- **FR-5.1:** Users can paste copied conditions at any position
- **FR-5.2:** Paste row appears below the last condition when clipboard has data
- **FR-5.3:** Paste row shows: "Paste X copied row(s) here"
- **FR-5.4:** Clicking paste row inserts copied conditions at that position
- **FR-5.5:** Maximum of 50 conditions can be pasted at once
- **FR-5.6:** Pasted conditions receive new unique IDs
- **FR-5.7:** Keyboard shortcut: `Ctrl/Cmd + V` (handled by PasteRow component)

#### 2.2.3 Cancel Copy
- **FR-6.1:** Users can cancel copy operation via cancel button
- **FR-6.2:** Cancel button appears when clipboard has data
- **FR-6.3:** Keyboard shortcut: `Escape` key to cancel copy
- **FR-6.4:** Canceling clears clipboard and removes paste row

### 2.3 Grouping Functionality

#### 2.3.1 Create Group
- **FR-7.1:** Users can group selected conditions with parentheses
- **FR-7.2:** Group button is enabled only when:
  - At least 2 conditions are selected
  - All selected conditions are complete
- **FR-7.3:** Keyboard shortcut: `Ctrl/Cmd + G` when conditions are selected
- **FR-7.4:** Groups are created between the first and last selected condition indices
- **FR-7.5:** Maximum of 200 groups allowed (`MAX_GROUPINGS = 200`)
- **FR-7.6:** Maximum nesting depth of 10 levels (`MAX_GROUP_NESTING_DEPTH = 10`)
- **FR-7.7:** Maximum of 10 groupings per row
- **FR-7.8:** Groups cannot overlap unless fully nested
- **FR-7.9:** Each group receives a unique color for visual identification
- **FR-7.10:** Group colors are generated using golden angle distribution algorithm

#### 2.3.2 Remove Group
- **FR-8.1:** Users can ungroup selected conditions
- **FR-8.2:** Ungroup button is enabled only when selected rows are part of a group
- **FR-8.3:** Ungrouping removes parentheses around selected conditions
- **FR-8.4:** Only groups that fully contain selected conditions are removed

### 2.4 Condition Configuration

#### 2.4.1 Object Selection
- **FR-9.1:** Users select an object (table) from a hierarchical dropdown
- **FR-9.2:** Objects are organized in a tree structure:
  - Top level: Object names (e.g., "Users", "Tickets", "Products")
  - Nested levels: Categories (e.g., "User Details", "Identity")
  - Final level: Field groups (e.g., "Identity", "Timestamps")
- **FR-9.3:** HierarchicalDropdown component displays the tree structure
- **FR-9.4:** Selecting an object enables the Column dropdown
- **FR-9.5:** Object selection clears column, operator, and value if changed

#### 2.4.2 Column Selection
- **FR-10.1:** Users select a column (field) from a searchable dropdown
- **FR-10.2:** Column dropdown is enabled only when object is selected
- **FR-10.3:** Columns are filtered based on selected object
- **FR-10.4:** SearchableDropdown component provides search functionality
- **FR-10.5:** Column selection determines available operators and value input type
- **FR-10.6:** Column selection clears operator and value if changed

#### 2.4.3 Operator Selection
- **FR-11.1:** Users select an operator from a dropdown
- **FR-11.2:** Available operators depend on field type:
  - **Text:** `=`, `contains`, `does not contain`, `starts with`, `ends with`, `is null`
  - **Number:** `=`, `<>`, `>`, `>=`, `<`, `<=`, `is null`
  - **Date:** `on`, `on or before`, `on or after`, `between`, `not between`, `in`, `not in`, `is null`
  - **Dropdown:** `in`, `not in`, `is null`
- **FR-11.3:** Operator dropdown is enabled only when column is selected
- **FR-11.4:** Operator selection determines value input component type
- **FR-11.5:** Changing operator clears value if incompatible

#### 2.4.4 Value Input
- **FR-12.1:** Value input type depends on operator and field type:
  - **IsNullValueInput:** For `is null` operator (Yes/No toggle)
  - **DateRangeInput:** For date `in`/`not in` operators (period selection)
  - **DateTimePicker:** For date `on`/`on or before`/`on or after` operators
  - **DateTimeRangeInput:** For date `between`/`not between` operators
  - **MultiSelectDropdown:** For dropdown fields with `in`/`not in` operators
  - **TextField:** For text and number fields
- **FR-12.2:** Value input is enabled only when operator is selected
- **FR-12.3:** Maximum string value length: 10,000 characters (`MAX_STRING_VALUE_LENGTH`)
- **FR-12.4:** Maximum IN clause items: 1,000 (`MAX_IN_CLAUSE_ITEMS`)
- **FR-12.5:** Values are validated based on field type and operator

#### 2.4.5 Grouping Toggle (AND/OR)
- **FR-13.1:** Users can toggle between AND/OR for each condition
- **FR-13.2:** Toggle is disabled if:
  - Condition row is incomplete
  - Condition is the last complete row
- **FR-13.3:** Default grouping is 'AND'
- **FR-13.4:** Grouping applies to the relationship with the next condition

### 2.5 Row Enable/Disable Logic

#### 2.5.1 Sequential Row Activation
- **FR-14.1:** First row is always enabled
- **FR-14.2:** Subsequent rows are enabled only when the previous row is complete
- **FR-14.3:** A row is considered complete when:
  - Object is selected
  - Column is selected
  - Operator is selected
  - Value is valid (based on operator type)
- **FR-14.4:** Disabled rows show visual indication (grayed out, disabled inputs)

### 2.6 SQL Generation

#### 2.6.1 Real-time SQL Generation
- **FR-15.1:** SQL query is generated automatically as conditions change
- **FR-15.2:** SQL generation is debounced (250ms delay)
- **FR-15.3:** Only complete conditions are included in SQL
- **FR-15.4:** Maximum SQL query length: 100,000 characters (`MAX_SQL_QUERY_LENGTH`)
- **FR-15.5:** SQL syntax follows ANSI SQL standards:
  - Identifiers are double-quoted: `"Object"."Column"`
  - String values are single-quoted: `'value'`
  - Single quotes in values are escaped: `''` (doubled)
  - Operators are properly formatted (e.g., `LIKE`, `IN`, `BETWEEN`)

#### 2.6.2 SQL Preview
- **FR-16.1:** Users can preview the generated SQL query
- **FR-16.2:** Filter Preview button opens a popover with colored SQL
- **FR-16.3:** Parentheses are color-coded to match visual grouping
- **FR-16.4:** Preview popover is positioned bottom-right of button
- **FR-16.5:** Preview popover has maximum width of 1115px and max height of 40vh
- **FR-16.6:** Preview button is disabled when no SQL is generated

### 2.7 Filter Management

#### 2.7.1 Filter Name
- **FR-17.1:** Users can enter a filter name in the footer
- **FR-17.2:** Filter name is required for Save and Run operations
- **FR-17.3:** Maximum filter name length: 255 characters (`MAX_FILTER_NAME_LENGTH`)
- **FR-17.4:** Filter name is sanitized to prevent XSS attacks
- **FR-17.5:** Invalid characters (`<`, `>`, `"`) are removed from filter name

#### 2.7.2 Save Filter
- **FR-18.1:** Users can save the current query as a named filter
- **FR-18.2:** Save button validates:
  - All rows are complete or cleared
  - Filter name is not blank
  - Filter name has no invalid characters
  - SQL query length is within limits
- **FR-18.3:** Save operation triggers `onSave` callback (if provided)
- **FR-18.4:** Visual feedback on validation errors

#### 2.7.3 Run Filter
- **FR-19.1:** Users can execute the current query
- **FR-19.2:** Run button validates same as Save button
- **FR-19.3:** Run operation triggers `onRun` callback (if provided)
- **FR-19.4:** Visual feedback on validation errors

### 2.8 Archive Data Toggle

#### 2.8.1 Include Archive Data
- **FR-20.1:** Users can toggle inclusion of archive data
- **FR-20.2:** Toggle button is always enabled
- **FR-20.3:** Visual state indicates when archive data is included (blue background)
- **FR-20.4:** Toggle state is stored in `includeArchiveData` state

### 2.9 SQL Parsing (Paste from SQL)

#### 2.9.1 Parse SQL Query
- **FR-21.1:** Users can paste SQL queries into the editable query field
- **FR-21.2:** SQL parser converts SQL back to conditions and groups
- **FR-21.3:** Parser handles:
  - Identifiers: `"Object"."Column"`
  - Operators: `=`, `LIKE`, `IN`, `NOT IN`, `BETWEEN`, `NOT BETWEEN`, `IS NULL`, `IS NOT NULL`
  - Values: Quoted strings, numbers, dates
  - Logical operators: `AND`, `OR`
  - Parentheses for grouping
- **FR-21.4:** Parser validates:
  - Object.Column combination exists in schema
  - Date formats are valid
  - Parentheses are balanced
- **FR-21.5:** Parsed conditions replace existing conditions

---

## 3. UI/UX Requirements

### 3.1 Layout Structure

#### 3.1.1 Overall Layout
- **UX-1.1:** Application uses Material UI components with consistent spacing
- **UX-1.2:** Main container has maximum width of 1300px, centered
- **UX-1.3:** Background color: `rgb(243 244 246)` (grey.100)
- **UX-1.4:** Main content wrapped in Paper component with elevation 3
- **UX-1.5:** Padding: 24px (3 units) around main content

#### 3.1.2 Action Bar
- **UX-2.1:** Located at the top of the query builder
- **UX-2.2:** Contains:
  - Left: "Define conditions:" label, Archive data toggle, Error notification, Copy notification
  - Right: Add, Copy, Cancel Copy, Group, Ungroup, Delete buttons
- **UX-2.3:** Buttons arranged horizontally with spacing
- **UX-2.4:** Button colors:
  - Primary actions (Add, Copy, Group): Blue (`rgb(37 99 235)`)
  - Destructive actions (Delete, Cancel): Red (`rgb(220 38 38)`)
- **UX-2.5:** Disabled buttons show gray background (`rgb(229 231 235)`)

#### 3.1.3 Conditions Table
- **UX-3.1:** Table displays all conditions in rows
- **UX-3.2:** Table columns:
  1. Select (checkbox)
  2. Group (parentheses display)
  3. Object (dropdown)
  4. Column (dropdown)
  5. Operator (dropdown)
  6. Value (various input types)
  7. Grouping (AND/OR toggle)
- **UX-3.3:** Table has sticky header
- **UX-3.4:** Maximum height: 240px with vertical scroll
- **UX-3.5:** Background color: `rgb(239 246 255)` (light blue)
- **UX-3.6:** Row hover effect: `rgb(249 250 251)` (light gray)
- **UX-3.7:** Selected rows: `rgb(239 246 255)` (blue tint)
- **UX-3.8:** Focused rows: `rgb(219 234 254)` (darker blue)

#### 3.1.4 Footer Section
- **UX-4.1:** Located at the bottom of the query builder
- **UX-4.2:** Contains:
  - Left: Filter name input field
  - Right: Save, Filter Preview, Run buttons
- **UX-4.3:** Buttons arranged horizontally with spacing
- **UX-4.4:** Button styles:
  - Save: Outlined, blue border
  - Filter Preview: Outlined, blue border
  - Run: Contained, blue background

### 3.2 Visual Design

#### 3.2.1 Color Scheme
- **UX-5.1:** Primary color: `rgb(37 99 235)` (blue-600)
- **UX-5.2:** Success color: Green (for notifications)
- **UX-5.3:** Error color: `rgb(220 38 38)` (red-600)
- **UX-5.4:** Disabled color: `rgb(229 231 235)` (gray-200)
- **UX-5.5:** Background colors:
  - Main: `rgb(243 244 246)` (gray-100)
  - Table: `rgb(239 246 255)` (blue-50)
  - Selected: `rgb(239 246 255)` (blue-50)
  - Hover: `rgb(249 250 251)` (gray-50)

#### 3.2.2 Typography
- **UX-6.1:** Font family: System fonts (Material UI default)
- **UX-6.2:** Font sizes:
  - Labels: 14px (subtitle2)
  - Buttons: 10px (0.625rem)
  - Inputs: 14px (default)
  - SQL Preview: 10px (monospace)
- **UX-6.3:** Font weights:
  - Labels: 600 (bold)
  - Buttons: 600 (semibold)
  - SQL Preview: Normal (monospace)

#### 3.2.3 Spacing
- **UX-7.1:** Button padding: 8px horizontal, 4px vertical
- **UX-7.2:** Input padding: Material UI default
- **UX-7.3:** Table cell padding: 4px horizontal, 4px vertical
- **UX-7.4:** Section spacing: 16px (2 units) between sections

### 3.3 Interactive Behaviors

#### 3.3.1 Hover Effects
- **UX-8.1:** Buttons show darker background on hover
- **UX-8.2:** Table rows show light gray background on hover
- **UX-8.3:** Dropdowns show hover effects on options

#### 3.3.2 Focus States
- **UX-9.1:** Focused elements show blue outline (`rgb(37 99 235)`)
- **UX-9.2:** Focus outline width: 2px
- **UX-9.3:** Focus offset: 2px (or -2px for table rows)
- **UX-9.4:** Keyboard navigation follows focus order

#### 3.3.3 Selection States
- **UX-10.1:** Selected rows show blue background tint
- **UX-10.2:** Selected checkboxes show checked state
- **UX-10.3:** Multi-selection is supported

#### 3.3.4 Disabled States
- **UX-11.1:** Disabled elements show gray background
- **UX-11.2:** Disabled elements have reduced opacity
- **UX-11.3:** Cursor changes to "not-allowed" on disabled elements
- **UX-11.4:** Disabled tooltips explain why element is disabled

### 3.4 Feedback Mechanisms

#### 3.4.1 Error Notifications
- **UX-12.1:** Errors appear in Action Bar as red notification
- **UX-12.2:** Error messages are clear and actionable
- **UX-12.3:** Errors auto-dismiss after 5 seconds
- **UX-12.4:** Multiple errors can be displayed

#### 3.4.2 Success Notifications
- **UX-13.1:** Copy notifications appear in Action Bar as green notification
- **UX-13.2:** Copy notification shows: "X row(s) copied"
- **UX-13.3:** Copy notification auto-dismisses after 3 seconds

#### 3.4.3 Loading States
- **UX-14.1:** SQL generation shows no loading indicator (instant)
- **UX-14.2:** Save/Run operations may show loading (implementation dependent)

### 3.5 Responsive Design

#### 3.5.1 Desktop Layout
- **UX-15.1:** Optimized for desktop screens (minimum 1024px width)
- **UX-15.2:** Fixed maximum width: 1300px
- **UX-15.3:** Horizontal scrolling for wide tables is avoided

#### 3.5.2 Mobile Considerations
- **UX-16.1:** Not optimized for mobile (desktop-first design)
- **UX-16.2:** Filter Preview popover adjusts to 90vw on small screens

---

## 4. Technical Requirements

### 4.1 Component Architecture

#### 4.1.1 Main Components
- **TR-1.1:** `QueryBuilder.js` - Main container component
- **TR-1.2:** `useQueryBuilder.js` - Custom hook with all business logic
- **TR-1.3:** `ActionBar.js` - Toolbar with action buttons
- **TR-1.4:** `ConditionsTable.js` - Table container for conditions
- **TR-1.5:** `ConditionRow.js` - Individual condition row
- **TR-1.6:** `FooterSection.js` - Footer with filter name and actions

#### 4.1.2 Sub-Components
- **TR-2.1:** `SelectCell.js` - Checkbox for row selection
- **TR-2.2:** `GroupCell.js` - Parentheses display
- **TR-2.3:** `ObjectCell.js` - Object dropdown
- **TR-2.4:** `FieldCell.js` - Column dropdown
- **TR-2.5:** `OperatorCell.js` - Operator dropdown
- **TR-2.6:** `ValueCell.js` - Value input (conditional rendering)
- **TR-2.7:** `GroupingCell.js` - AND/OR toggle

#### 4.1.3 Input Components
- **TR-3.1:** `IsNullValueInput.js` - Yes/No toggle for IS NULL
- **TR-3.2:** `DateRangeInput.js` - Period selection for date IN/NOT IN
- **TR-3.3:** `DateTimePicker.js` - Date/time picker for exact dates
- **TR-3.4:** `DateTimeRangeInput.js` - Date range picker for BETWEEN

#### 4.1.4 Dropdown Components
- **TR-4.1:** `HierarchicalDropdown.js` - Tree structure for objects
- **TR-4.2:** `SearchableDropdown.js` - Searchable dropdown for columns
- **TR-4.3:** `MultiSelectDropdown.js` - Multi-select with chips for dropdown fields

### 4.2 State Management

#### 4.2.1 State Structure
- **TR-5.1:** Conditions array: `Array<Condition>`
- **TR-5.2:** Groups array: `Array<Group>`
- **TR-5.3:** Filter name: `string`
- **TR-5.4:** Clipboard: `Array<Condition> | null`
- **TR-5.5:** Error message: `string`
- **TR-5.6:** Copy notification: `string`
- **TR-5.7:** Editable query: `string`
- **TR-5.8:** Include archive data: `boolean`
- **TR-5.9:** Focused row index: `number`
- **TR-5.10:** Group colors: `Record<string, string>`

#### 4.2.2 Controlled vs Uncontrolled
- **TR-6.1:** Component supports both controlled and uncontrolled modes
- **TR-6.2:** Controlled mode: Props `initialConditions`, `initialGroups`, `initialFilterName`, `onChange`
- **TR-6.3:** Uncontrolled mode: Internal state management
- **TR-6.4:** Mode determined by presence of `initialConditions` prop

### 4.3 Performance Optimizations

#### 4.3.1 Debouncing
- **TR-7.1:** SQL generation debounced with 250ms delay
- **TR-7.2:** Debouncing prevents excessive re-renders

#### 4.3.2 Memoization
- **TR-8.1:** `useMemo` for expensive computations (SQL generation, filtering)
- **TR-8.2:** `useCallback` for event handlers passed to children
- **TR-8.3:** `React.memo` for ConditionRow component

#### 4.3.3 Memory Management
- **TR-9.1:** All `setTimeout` calls tracked and cleared on unmount
- **TR-9.2:** Row refs cleaned up when conditions are removed
- **TR-9.3:** Event listeners removed on component unmount

### 4.4 Utilities and Helpers

#### 4.4.1 SQL Generation
- **TR-10.1:** `sqlGenerator.js` - Generates SQL from conditions and groups
- **TR-10.2:** Handles all operator types and value formats
- **TR-10.3:** Validates groups and conditions before generation

#### 4.4.2 SQL Parsing
- **TR-11.1:** `sqlParser.js` - Parses SQL back to conditions and groups
- **TR-11.2:** Handles identifiers, operators, values, logical operators, parentheses
- **TR-11.3:** Validates parsed data against schema

#### 4.4.3 SQL Helpers
- **TR-12.1:** `sqlHelpers.js` - Utility functions:
  - `isRowComplete()` - Validates condition completeness
  - `quoteIdentifier()` - Quotes SQL identifiers
  - `escapeSqlString()` - Escapes SQL string values
  - `sanitizeFilterName()` - Sanitizes filter names

#### 4.4.4 Date Helpers
- **TR-13.1:** `dateHelpers.js` - Date utility functions:
  - `calculateDateRange()` - Calculates date ranges for periods
  - Date formatting and parsing

#### 4.4.5 Hierarchy Helpers
- **TR-14.1:** `hierarchyHelpers.js` - Flattens hierarchical schema
- **TR-14.2:** Provides field lookup by object.column key

### 4.5 Constants and Configuration

#### 4.5.1 Schema Definitions
- **TR-15.1:** `schema.js` - Hierarchical schema structure
- **TR-15.2:** `operators.js` - Operator mappings and field types
- **TR-15.3:** `config.js` - Performance limits and configuration

#### 4.5.2 Configuration Values
- **TR-16.1:** Maximum conditions: 100
- **TR-16.2:** Maximum groups: 200
- **TR-16.3:** Maximum string value length: 10,000
- **TR-16.4:** Maximum IN clause items: 1,000
- **TR-16.5:** Maximum paste conditions: 50
- **TR-16.6:** Maximum SQL query length: 100,000
- **TR-16.7:** Maximum filter name length: 255
- **TR-16.8:** Maximum group nesting depth: 10

---

## 5. Validation Rules

### 5.1 Row Completion Validation

#### 5.1.1 Required Fields
- **VAL-1.1:** Object must be selected
- **VAL-1.2:** Column must be selected
- **VAL-1.3:** Operator must be selected
- **VAL-1.4:** Value must be valid based on operator type

#### 5.1.2 Value Validation by Operator
- **VAL-2.1:** `is null` operator requires value: "Yes" or "No"
- **VAL-2.2:** `in`/`not in` operators require array with at least 1 item
- **VAL-2.3:** `between`/`not between` operators require object with `start` and `end` dates
- **VAL-2.4:** Regular operators require non-empty string value
- **VAL-2.5:** Date operators require valid date format

### 5.2 Input Length Validation

#### 5.2.1 String Values
- **VAL-3.1:** Maximum length: 10,000 characters
- **VAL-3.2:** Validation occurs on input change
- **VAL-3.3:** Error message: "Value exceeds maximum length of 10,000 characters"

#### 5.2.2 Filter Name
- **VAL-4.1:** Maximum length: 255 characters
- **VAL-4.2:** HTML `maxLength` attribute enforced
- **VAL-4.3:** Validation occurs on input change and save/run

#### 5.2.3 IN Clause Items
- **VAL-5.1:** Maximum items: 1,000
- **VAL-5.2:** Validation occurs when array value is set
- **VAL-5.3:** Items beyond limit are truncated with warning

### 5.3 Group Validation

#### 5.3.1 Group Creation Rules
- **VAL-6.1:** Minimum 2 conditions required to create group
- **VAL-6.2:** All selected conditions must be complete
- **VAL-6.3:** Groups cannot overlap unless fully nested
- **VAL-6.4:** Maximum nesting depth: 10 levels
- **VAL-6.5:** Maximum 10 groupings per row
- **VAL-6.6:** Maximum 200 total groups

#### 5.3.2 Group Validation Errors
- **VAL-7.1:** "Cannot create overlapping groups. Groups must be fully nested or completely separate."
- **VAL-7.2:** "Maximum nesting depth of 10 levels exceeded."
- **VAL-7.3:** "These rows are already grouped."
- **VAL-7.4:** "Row cannot have more than 10 groupings."

### 5.4 Copy/Paste Validation

#### 5.4.1 Copy Validation
- **VAL-8.1:** At least 1 condition must be selected
- **VAL-8.2:** All selected conditions must be complete
- **VAL-8.3:** Maximum 50 conditions can be copied

#### 5.4.2 Paste Validation
- **VAL-9.1:** Maximum 50 conditions can be pasted
- **VAL-9.2:** Validation occurs before paste operation

### 5.5 SQL Generation Validation

#### 5.5.1 Query Length
- **VAL-10.1:** Maximum SQL query length: 100,000 characters
- **VAL-10.2:** Validation occurs during SQL generation
- **VAL-10.3:** Error message: "Generated SQL query exceeds maximum length of 100,000 characters"

#### 5.5.2 Save/Run Validation
- **VAL-11.1:** All rows must be complete or cleared
- **VAL-11.2:** Filter name cannot be blank
- **VAL-11.3:** Filter name cannot contain invalid characters (`<`, `>`, `"`)
- **VAL-11.4:** SQL query length must be within limits

### 5.6 SQL Parsing Validation

#### 5.6.1 Syntax Validation
- **VAL-12.1:** Parentheses must be balanced
- **VAL-12.2:** Object.Column combinations must exist in schema
- **VAL-12.3:** Operators must be valid for field type
- **VAL-12.4:** Date formats must be valid (YYYY-MM-DD or YYYY-MM-DD HH:mm:ss)

#### 5.6.2 Parsing Errors
- **VAL-13.1:** "Mismatched parentheses: Missing closing parenthesis."
- **VAL-13.2:** "Invalid date format for [Object].[Column]. Expected format: YYYY-MM-DD."
- **VAL-13.3:** "Date range operator requires format: 'YYYY-MM-DD' AND 'YYYY-MM-DD'."

---

## 6. Performance Limitations

### 6.1 Input Limits

#### 6.1.1 String Value Length
- **PERF-1.1:** Maximum: 10,000 characters
- **PERF-1.2:** Purpose: Prevent memory issues
- **PERF-1.3:** Enforcement: HTML `maxLength` attribute + validation

#### 6.1.2 IN Clause Items
- **PERF-2.1:** Maximum: 1,000 items
- **PERF-2.2:** Purpose: Prevent SQL performance issues
- **PERF-2.3:** Enforcement: Truncation with warning

#### 6.1.3 Filter Name Length
- **PERF-3.1:** Maximum: 255 characters
- **PERF-3.2:** Purpose: Standard database limit
- **PERF-3.3:** Enforcement: HTML `maxLength` attribute

### 6.2 Operation Limits

#### 6.2.1 Conditions
- **PERF-4.1:** Maximum: 100 conditions
- **PERF-4.2:** Purpose: Prevent UI performance degradation
- **PERF-4.3:** Enforcement: Validation on add condition

#### 6.2.2 Groups
- **PERF-5.1:** Maximum: 200 groups
- **PERF-5.2:** Purpose: Prevent rendering performance issues
- **PERF-5.3:** Enforcement: Validation on group creation

#### 6.2.3 Group Nesting Depth
- **PERF-6.1:** Maximum: 10 levels
- **PERF-6.2:** Purpose: Prevent recursion issues
- **PERF-6.3:** Enforcement: Validation on group creation

#### 6.2.4 Groupings Per Row
- **PERF-7.1:** Maximum: 10 groupings per row
- **PERF-7.2:** Purpose: Prevent visual clutter and performance issues
- **PERF-7.3:** Enforcement: Validation on group creation

#### 6.2.5 Paste Operations
- **PERF-8.1:** Maximum: 50 conditions per paste
- **PERF-8.2:** Purpose: Prevent UI freeze
- **PERF-8.3:** Enforcement: Validation before paste

### 6.3 SQL Query Limits

#### 6.3.1 Query Length
- **PERF-9.1:** Maximum: 100,000 characters
- **PERF-9.2:** Purpose: Prevent performance issues
- **PERF-9.3:** Enforcement: Validation during SQL generation and save/run

---

## 7. Security Requirements

### 7.1 XSS Prevention

#### 7.1.1 HTML Sanitization
- **SEC-1.1:** All user-generated content sanitized with DOMPurify
- **SEC-1.2:** Filter names sanitized using `sanitizeFilterName()` function
- **SEC-1.3:** SQL preview sanitized before rendering with `dangerouslySetInnerHTML`
- **SEC-1.4:** DOMPurify configuration: `ALLOWED_TAGS: []` for query preview
- **SEC-1.5:** HTML entities escaped: `&`, `<`, `>`, `"`, `'`

#### 7.1.2 Filter Name Sanitization
- **SEC-2.1:** HTML tags removed
- **SEC-2.2:** HTML entities escaped
- **SEC-2.3:** Invalid characters removed: `<`, `>`, `"`
- **SEC-2.4:** Trimmed whitespace

### 7.2 SQL Injection Prevention

#### 7.2.1 Identifier Quoting
- **SEC-3.1:** All identifiers quoted with double quotes: `"Object"."Column"`
- **SEC-3.2:** Special characters in identifiers properly escaped
- **SEC-3.3:** Empty identifiers return empty string (not `""`)

#### 7.2.2 String Value Escaping
- **SEC-4.1:** Single quotes escaped by doubling: `'` becomes `''`
- **SEC-4.2:** All string values wrapped in single quotes
- **SEC-4.3:** Prevents SQL injection via value manipulation

#### 7.2.3 IN Clause Protection
- **SEC-5.1:** Array values properly quoted and escaped
- **SEC-5.2:** Maximum items limit prevents excessive values
- **SEC-5.3:** Values validated before inclusion in SQL

### 7.3 Input Validation

#### 7.3.1 Type Validation
- **SEC-6.1:** All inputs validated for expected types
- **SEC-6.2:** Date values validated for correct format
- **SEC-6.3:** Number values validated for numeric type

#### 7.3.2 Length Validation
- **SEC-7.1:** All length limits enforced (see Performance Limitations)
- **SEC-7.2:** Prevents buffer overflow attacks
- **SEC-7.3:** Prevents memory exhaustion

---

## 8. Accessibility Requirements

### 8.1 WCAG 2.1 Compliance

#### 8.1.1 Level AA Compliance
- **ACC-1.1:** Application meets WCAG 2.1 Level AA standards
- **ACC-1.2:** Keyboard navigation fully functional
- **ACC-1.3:** Screen reader compatible
- **ACC-1.4:** Color contrast meets standards

### 8.2 Keyboard Navigation

#### 8.2.1 Global Shortcuts
- **ACC-2.1:** `Ctrl/Cmd + A` - Add condition
- **ACC-2.2:** `Ctrl/Cmd + C` - Copy selected conditions
- **ACC-2.3:** `Ctrl/Cmd + G` - Group selected conditions
- **ACC-2.4:** `Delete`/`Backspace` - Delete selected conditions
- **ACC-2.5:** `Escape` - Cancel copy operation
- **ACC-2.6:** Shortcuts disabled when typing in inputs

#### 8.2.2 Table Navigation
- **ACC-3.1:** `Arrow Up` - Move focus to previous row
- **ACC-3.2:** `Arrow Down` - Move focus to next row
- **ACC-3.3:** `Space` - Toggle row selection
- **ACC-3.4:** `Enter` - Focus first input in row
- **ACC-3.5:** Focus wraps at table boundaries

#### 8.2.3 Focus Management
- **ACC-4.1:** Focus indicators visible (2px blue outline)
- **ACC-4.2:** Focus order follows logical flow
- **ACC-4.3:** Focus trapped in popovers/dialogs
- **ACC-4.4:** Focus returns to trigger after closing popover

### 8.3 ARIA Attributes

#### 8.3.1 Roles
- **ACC-5.1:** `role="application"` - Main QueryBuilder container
- **ACC-5.2:** `role="toolbar"` - Action bar
- **ACC-5.3:** `role="region"` - Conditions table
- **ACC-5.4:** `role="dialog"` - Filter preview popover
- **ACC-5.5:** `role="row"` - Table rows
- **ACC-5.6:** `role="contentinfo"` - Footer section

#### 8.3.2 Labels
- **ACC-6.1:** `aria-label` - All interactive elements
- **ACC-6.2:** `aria-labelledby` - Complex components
- **ACC-6.3:** `aria-describedby` - Input descriptions

#### 8.3.3 States
- **ACC-7.1:** `aria-selected` - Selected rows
- **ACC-7.2:** `aria-disabled` - Disabled buttons
- **ACC-7.3:** `aria-pressed` - Toggle buttons
- **ACC-7.4:** `aria-expanded` - Dropdowns
- **ACC-7.5:** `aria-haspopup` - Buttons with popovers

#### 8.3.4 Live Regions
- **ACC-8.1:** `aria-live="polite"` - SQL preview updates
- **ACC-8.2:** Error notifications announced to screen readers

### 8.4 Skip Links

#### 8.4.1 Navigation Links
- **ACC-9.1:** Skip to toolbar link
- **ACC-9.2:** Skip to conditions table link
- **ACC-9.3:** Skip to footer actions link
- **ACC-9.4:** Links visible on focus (keyboard navigation)

### 8.5 Visual Indicators

#### 8.5.1 Focus Indicators
- **ACC-10.1:** 2px solid blue outline on focused elements
- **ACC-10.2:** Outline offset: 2px (or -2px for table rows)
- **ACC-10.3:** Visible in high contrast mode

#### 8.5.2 Selection Indicators
- **ACC-11.1:** Selected rows have blue background tint
- **ACC-11.2:** Selected checkboxes visually distinct
- **ACC-11.3:** Selection state announced to screen readers

---

## 9. Data Structures

### 9.1 Condition Object

```typescript
interface Condition {
  id: string;                    // Unique identifier (e.g., "1234567890-1")
  object: string;                // Object name (e.g., "Users", "Tickets")
  column: string;                // Column name (e.g., "Email", "Status")
  operator: string;              // Operator (e.g., "=", "contains", "in")
  value: string | string[] | {   // Value (type depends on operator)
    start: { date: string, time?: string },
    end: { date: string, time?: string }
  } | null;
  grouping: 'AND' | 'OR';       // Logical operator for next condition
  isSelected: boolean;           // Selection state for copy/delete/group
}
```

### 9.2 Group Object

```typescript
interface Group {
  id: string;                    // Unique identifier
  start: number;                 // Start condition index (0-based)
  end: number;                   // End condition index (0-based, inclusive)
}
```

### 9.3 Schema Structure

```typescript
interface HierarchicalSchema {
  [objectName: string]: {
    [categoryName: string]: {
      [fieldGroupName: string]: {
        fields: string[];        // Array of field names
      }
    }
  }
}
```

### 9.4 Field Type Mapping

```typescript
interface FieldTypeMap {
  [objectColumnKey: string]: 'text' | 'number' | 'date' | 'dropdown';
}
// Example: "Users.Email": "text"
```

### 9.5 Operator Mapping

```typescript
interface OperatorMap {
  text: string[];
  number: string[];
  date: string[];
  dropdown: string[];
  default: string[];
}
```

---

## 10. Component Specifications

### 10.1 QueryBuilder Component

#### Props
```typescript
interface QueryBuilderProps {
  initialConditions?: Condition[];
  initialGroups?: Group[];
  initialFilterName?: string;
  onChange?: (state: {
    conditions: Condition[];
    groups: Group[];
    filterName: string;
  }) => void;
  onSave?: (state: {
    conditions: Condition[];
    groups: Group[];
    filterName: string;
    sql: string;
  }) => void;
  onRun?: (state: {
    conditions: Condition[];
    groups: Group[];
    filterName: string;
    sql: string;
  }) => void;
}
```

#### Behavior
- Renders ActionBar, ConditionsTable, FooterSection
- Manages overall layout and spacing
- Provides skip links for accessibility
- Wraps content in ErrorBoundary

### 10.2 useQueryBuilder Hook

#### Return Value
```typescript
interface QueryBuilderHandlers {
  // State
  conditions: Condition[];
  groups: Group[];
  filterName: string;
  editableQuery: string;
  error: string;
  copyNotification: string;
  clipboard: Condition[] | null;
  includeArchiveData: boolean;
  focusedRowIndex: number;
  groupColors: Record<string, string>;
  
  // Methods
  handleAddCondition: () => void;
  handleConditionChange: (id: string, field: string, value: any) => void;
  handleRemoveSelectedConditions: () => void;
  handleCopySelected: () => void;
  handleCancelCopy: () => void;
  handleGroupSelected: () => void;
  handleRemoveGroup: () => void;
  setFilterName: (name: string) => void;
  handleSave: () => void;
  handleRun: () => void;
  setIncludeArchiveData: (value: boolean) => void;
  setFocusedRowIndex: (index: number) => void;
  renderColoredQuery: (query: string) => string;
  isRowComplete: (condition: Condition) => boolean;
  canCopy: boolean;
  canGroup: boolean;
  canRemoveGroup: boolean;
  canRemoveSelected: boolean;
  operatorMap: OperatorMap;
  mockSchemaTypes: FieldTypeMap;
  rowRefs: React.MutableRefObject<Map<string, HTMLElement>>;
  safeSetTimeout: (callback: () => void, delay: number) => number;
}
```

### 10.3 Input Components

#### IsNullValueInput
- **Props:** `value: 'Yes' | 'No'`, `onChange: (value: string) => void`, `disabled: boolean`
- **Renders:** ToggleButtonGroup with Yes/No options
- **Used for:** `is null` operator

#### DateRangeInput
- **Props:** `value: string`, `onChange: (value: string) => void`, `disabled: boolean`
- **Renders:** Select dropdown for period selection (Today, Yesterday, This Week, etc.)
- **Used for:** Date `in`/`not in` operators

#### DateTimePicker
- **Props:** `value: { date: string, time?: string }`, `onChange: (value: object) => void`, `disabled: boolean`
- **Renders:** TextField with date and time inputs
- **Used for:** Date `on`/`on or before`/`on or after` operators

#### DateTimeRangeInput
- **Props:** `value: { start: { date: string, time?: string }, end: { date: string, time?: string } }`, `onChange: (value: object) => void`, `disabled: boolean`
- **Renders:** Two DateTimePicker components
- **Used for:** Date `between`/`not between` operators

### 10.4 Dropdown Components

#### HierarchicalDropdown
- **Props:** `value: string`, `options: HierarchicalSchema`, `onChange: (value: string) => void`, `disabled: boolean`
- **Renders:** Autocomplete with tree structure
- **Used for:** Object selection

#### SearchableDropdown
- **Props:** `value: string`, `options: string[]`, `onChange: (value: string) => void`, `disabled: boolean`
- **Renders:** Autocomplete with search
- **Used for:** Column selection

#### MultiSelectDropdown
- **Props:** `value: string[]`, `options: string[]`, `onChange: (value: string[]) => void`, `disabled: boolean`
- **Renders:** Autocomplete with chips for selected values
- **Used for:** Dropdown fields with `in`/`not in` operators

---

## 11. Error Handling

### 11.1 Error Types

#### 11.1.1 Validation Errors
- **ERR-1.1:** Row completion errors
- **ERR-1.2:** Input length errors
- **ERR-1.3:** Group validation errors
- **ERR-1.4:** SQL generation errors

#### 11.1.2 System Errors
- **ERR-2.1:** SQL parsing errors
- **ERR-2.2:** Invalid data format errors
- **ERR-2.3:** Schema validation errors

### 11.2 Error Display

#### 11.2.1 Error Notification Component
- **ERR-3.1:** Red notification bar in Action Bar
- **ERR-3.2:** Error message displayed clearly
- **ERR-3.3:** Auto-dismisses after 5 seconds
- **ERR-3.4:** Multiple errors can be queued

#### 11.2.2 Error Messages
- **ERR-4.1:** Clear and actionable messages
- **ERR-4.2:** No technical jargon
- **ERR-4.3:** Indicates what action user should take

### 11.3 Error Recovery

#### 11.3.1 Graceful Degradation
- **ERR-5.1:** Invalid conditions are skipped during SQL generation
- **ERR-5.2:** Invalid groups are filtered out
- **ERR-5.3:** Application continues to function with partial data

#### 11.3.2 Error Boundaries
- **ERR-6.1:** ErrorBoundary component catches React errors
- **ERR-6.2:** Displays fallback UI on error
- **ERR-6.3:** Prevents application crash

---

## 12. Testing Requirements

### 12.1 Unit Testing

#### 12.1.1 Test Coverage
- **TEST-1.1:** Minimum 80% code coverage
- **TEST-1.2:** All utility functions tested
- **TEST-1.3:** All validation functions tested
- **TEST-1.4:** SQL generation tested with various inputs
- **TEST-1.5:** SQL parsing tested with various SQL queries

#### 12.1.2 Test Framework
- **TEST-2.1:** Jest for test runner
- **TEST-2.2:** React Testing Library for component testing
- **TEST-2.3:** @testing-library/jest-dom for DOM assertions

#### 12.1.3 Test Categories
- **TEST-3.1:** Security tests (XSS, SQL injection prevention)
- **TEST-3.2:** Accessibility tests (keyboard navigation, ARIA)
- **TEST-3.3:** Validation tests (all validation rules)
- **TEST-3.4:** Utility function tests (SQL generation, parsing, helpers)

### 12.2 Integration Testing

#### 12.2.1 Component Integration
- **TEST-4.1:** QueryBuilder component integration
- **TEST-4.2:** ConditionRow integration with handlers
- **TEST-4.3:** ActionBar integration with handlers
- **TEST-4.4:** FooterSection integration with handlers

#### 12.2.2 User Workflows
- **TEST-5.1:** Add condition workflow
- **TEST-5.2:** Copy/paste workflow
- **TEST-5.3:** Group creation workflow
- **TEST-5.4:** Save/Run workflow

### 12.3 QA Testing

#### 12.3.1 Functional Testing
- **TEST-6.1:** All functional requirements verified
- **TEST-6.2:** All validation rules tested
- **TEST-6.3:** All performance limits tested
- **TEST-6.4:** Error handling tested

#### 12.3.2 UI/UX Testing
- **TEST-7.1:** Visual design verified
- **TEST-7.2:** Responsive behavior tested
- **TEST-7.3:** Keyboard navigation tested
- **TEST-7.4:** Screen reader compatibility tested

#### 12.3.3 Cross-Browser Testing
- **TEST-8.1:** Chrome (latest)
- **TEST-8.2:** Firefox (latest)
- **TEST-8.3:** Edge (latest)
- **TEST-8.4:** Safari (latest, if applicable)

#### 12.3.4 Performance Testing
- **TEST-9.1:** SQL generation performance (< 1ms for typical queries)
- **TEST-9.2:** UI responsiveness with 100 conditions
- **TEST-9.3:** Memory usage with large datasets
- **TEST-9.4:** Rendering performance with 200 groups

### 12.4 Security Testing

#### 12.4.1 XSS Testing
- **TEST-10.1:** Filter name XSS attempts blocked
- **TEST-10.2:** SQL preview XSS attempts blocked
- **TEST-10.3:** All user inputs sanitized

#### 12.4.2 SQL Injection Testing
- **TEST-11.1:** SQL injection attempts in values blocked
- **TEST-11.2:** Identifier injection attempts blocked
- **TEST-11.3:** Operator injection attempts blocked

---

## Appendix A: Constants Reference

### A.1 Performance Limits
```javascript
MAX_CONDITIONS = 100
MAX_GROUPINGS = 200
MAX_STRING_VALUE_LENGTH = 10000
MAX_IN_CLAUSE_ITEMS = 1000
MAX_PASTE_CONDITIONS = 50
MAX_SQL_QUERY_LENGTH = 100000
MAX_FILTER_NAME_LENGTH = 255
MAX_GROUP_NESTING_DEPTH = 10
```

### A.2 Operator Mappings
```javascript
operatorMap = {
  text: ['contains', '=', 'does not contain', 'starts with', 'ends with', 'is null'],
  number: ['=', '<>', '>', '>=', '<', '<=', 'is null'],
  date: ['on', 'on or before', 'on or after', 'between', 'not between', 'in', 'not in', 'is null'],
  dropdown: ['in', 'not in', 'is null'],
  default: ['contains', '=', 'does not contain', 'starts with', 'ends with', 'is null']
}
```

### A.3 SQL Operator Map
```javascript
operatorSqlMap = {
  'on': '=',
  'on or before': '<=',
  'on or after': '>=',
  'between': 'BETWEEN',
  'not between': 'NOT BETWEEN',
  'is null': 'IS NULL',
  'contains': 'LIKE',
  'in': 'IN',
  'not in': 'NOT IN'
}
```

---

## Appendix B: Example SQL Queries

### B.1 Simple Query
```sql
"Users"."Email" = 'test@example.com'
```

### B.2 Multiple Conditions
```sql
"Users"."Email" = 'test@example.com' AND "Users"."Name" Contains 'John'
```

### B.3 Grouped Conditions
```sql
("Users"."Email" = 'test@example.com' OR "Users"."Name" Contains 'John') AND "Products"."Price" >= 100
```

### B.4 IN Clause
```sql
"Tickets"."Status" In ('New', 'Open', 'In Progress')
```

### B.5 Date Range
```sql
"Tickets"."Creation Date" Between '2024-01-01 00:00:00' AND '2024-12-31 23:59:59'
```

### B.6 IS NULL
```sql
"Users"."Phone" Is Not Null
```

---

## Document Control

**Version History:**
- v1.0 - Initial comprehensive requirements document

**Reviewers:**
- Development Team
- QA Team
- Product Management

**Approval:**
- [ ] Development Lead
- [ ] QA Lead
- [ ] Product Manager

---

## 13. shadcn/ui Implementation Guide

### 13.1 Component Mapping (Material UI → shadcn/ui)

| Material UI Component | shadcn/ui Equivalent | Installation Command |
|----------------------|---------------------|---------------------|
| `Paper` | `Card` or `div` with Tailwind classes | `npx shadcn-ui@latest add card` |
| `Table` | `Table` | `npx shadcn-ui@latest add table` |
| `TableRow` | `TableRow` | (included with table) |
| `TableCell` | `TableCell` | (included with table) |
| `TextField` | `Input` | `npx shadcn-ui@latest add input` |
| `Autocomplete` | `Command` + `Popover` | `npx shadcn-ui@latest add command` + `popover` |
| `Select` | `Select` | `npx shadcn-ui@latest add select` |
| `Button` | `Button` | `npx shadcn-ui@latest add button` |
| `IconButton` | `Button variant="ghost" size="icon"` | (use button component) |
| `Checkbox` | `Checkbox` | `npx shadcn-ui@latest add checkbox` |
| `ToggleButtonGroup` | `ToggleGroup` | `npx shadcn-ui@latest add toggle-group` |
| `Chip` | `Badge` | `npx shadcn-ui@latest add badge` |
| `Tooltip` | `Tooltip` | `npx shadcn-ui@latest add tooltip` |
| `Dialog` | `Dialog` | `npx shadcn-ui@latest add dialog` |
| `Popover` | `Popover` | `npx shadcn-ui@latest add popover` |
| `Typography` | Native HTML (`h2`, `p`, `span`) | N/A |
| `Stack` | `div` with `flex` Tailwind classes | N/A |
| Toast/Notification | `Toast` | `npx shadcn-ui@latest add toast` |

### 13.2 Installation Commands

Run these commands to install all required shadcn/ui components:

```bash
npx shadcn-ui@latest add button
npx shadcn-ui@latest add input
npx shadcn-ui@latest add table
npx shadcn-ui@latest add select
npx shadcn-ui@latest add checkbox
npx shadcn-ui@latest add dialog
npx shadcn-ui@latest add popover
npx shadcn-ui@latest add tooltip
npx shadcn-ui@latest add toggle-group
npx shadcn-ui@latest add badge
npx shadcn-ui@latest add command
npx shadcn-ui@latest add card
npx shadcn-ui@latest add toast
```

### 13.3 Custom Components to Build

#### HierarchicalDropdown
- **Base:** `Command` component with nested groups
- **Features:** Searchable, hierarchical display, keyboard navigation
- **Props:** `options` (hierarchical), `value`, `onChange`, `placeholder`, `disabled`

#### SearchableDropdown
- **Base:** `Command` or `Select` with search capability
- **Features:** Search/filter, keyboard navigation, clear button
- **Props:** `options` (flat array), `value`, `onChange`, `placeholder`, `disabled`

#### MultiSelectDropdown
- **Base:** `Popover` + `Command` + `Badge`
- **Features:** Multi-select with checkboxes, selected values as badges, search, max 1000 items
- **Props:** `options`, `value` (array), `onChange`, `placeholder`, `disabled`, `maxItems`

#### IsNullValueInput
- **Base:** `ToggleGroup` with two options
- **Features:** "Yes" (IS NULL) / "No" (IS NOT NULL) toggle
- **Props:** `value` ("Yes" | "No"), `onChange`, `disabled`

#### DateTimePicker
- **Base:** `Input` + `Popover` + Calendar component (install separately or use `react-day-picker`)
- **Features:** Date (MM/DD/YYYY), time (HH:MM AM/PM), optional time, icons
- **Props:** `value` (object with `date` and `time`), `onChange`, `disabled`

#### DateRangeInput
- **Base:** `Select` + `Input` for number
- **Features:** Period type (Current, Last, Next), number input, unit (Days, Weeks, Months, Years)
- **Props:** `value` (object with `period`, `n`, `unit`), `onChange`, `disabled`

#### DateTimeRangeInput
- **Base:** Two `DateTimePicker` components
- **Features:** Start date/time, end date/time, validation (start <= end)
- **Props:** `value` (object with `start` and `end`), `onChange`, `disabled`

### 13.4 Styling with Tailwind CSS

#### Color Classes
- Primary Blue: `bg-blue-600`, `text-blue-600`, `border-blue-600`
- Light Blue: `bg-blue-100`, `text-blue-600`
- Selected Row: `bg-blue-50`
- Hover: `hover:bg-blue-200`
- Error: `text-red-600`, `border-red-600`

#### Spacing
- Padding: `p-4` (16px), `px-2 py-1` (8px horizontal, 4px vertical)
- Gaps: `gap-2` (8px), `space-x-2`, `space-y-2`

#### Typography
- Text sizes: `text-sm` (14px), `text-xs` (12px)
- Font families: System sans-serif (default), `font-mono` for SQL

### 13.5 Icons (lucide-react)

Install: `npm install lucide-react`

Required icons:
- `Plus` - Add condition
- `Copy` - Copy selected
- `FileText` or `Clipboard` - Paste
- `Trash2` - Delete
- `FolderPlus` - Group
- `FolderMinus` - Ungroup
- `Save` - Save
- `Play` - Run
- `Eye` - Preview
- `Database` - Archive data
- `X` - Cancel/Close

### 13.6 Keyboard Accessibility Implementation

#### Global Shortcuts (ActionBar Component)

```jsx
useEffect(() => {
  const handleKeyDown = (e) => {
    // Only handle when not typing in inputs
    if (e.target.tagName === 'INPUT' || 
        e.target.tagName === 'TEXTAREA' || 
        e.target.isContentEditable) {
      return;
    }

    const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
    const ctrlKey = isMac ? e.metaKey : e.ctrlKey;

    if (ctrlKey && e.key === 'a') {
      e.preventDefault();
      handlers.handleAddCondition();
    } else if (ctrlKey && e.key === 'c' && handlers.canCopy) {
      e.preventDefault();
      handlers.handleCopySelected();
    } else if (ctrlKey && e.key === 'g' && handlers.canGroup) {
      e.preventDefault();
      handlers.handleGroupSelected();
    } else if ((e.key === 'Delete' || e.key === 'Backspace') && handlers.canRemoveSelected) {
      e.preventDefault();
      handlers.handleRemoveSelectedConditions();
    } else if (e.key === 'Escape' && handlers.clipboard) {
      e.preventDefault();
      handlers.handleCancelCopy();
    }
  };

  window.addEventListener('keydown', handleKeyDown);
  return () => window.removeEventListener('keydown', handleKeyDown);
}, [handlers]);
```

#### Table Row Navigation (ConditionsTable Component)

```jsx
useEffect(() => {
  const handleKeyDown = (e) => {
    if (!tableRef.current?.contains(document.activeElement)) return;

    const numRows = completedConditions.length;
    if (numRows === 0) return;

    let nextIndex = handlers.focusedRowIndex;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      nextIndex = handlers.focusedRowIndex >= numRows - 1 ? 0 : handlers.focusedRowIndex + 1;
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      nextIndex = handlers.focusedRowIndex <= 0 ? numRows - 1 : handlers.focusedRowIndex - 1;
    } else if (e.key === ' ' && handlers.focusedRowIndex > -1) {
      const focusedCondition = completedConditions[handlers.focusedRowIndex];
      if (focusedCondition) {
        e.preventDefault();
        handlers.handleConditionChange(focusedCondition.id, 'isSelected', !focusedCondition.isSelected);
      }
      return;
    } else if (e.key === 'Enter' && handlers.focusedRowIndex > -1) {
      const focusedCondition = completedConditions[handlers.focusedRowIndex];
      if (focusedCondition) {
        e.preventDefault();
        const rowEl = handlers.rowRefs.current.get(focusedCondition.id);
        if (rowEl) {
          const firstInput = rowEl.querySelector('input, select, button');
          if (firstInput) firstInput.focus();
        }
      }
      return;
    } else {
      return;
    }

    if (nextIndex !== handlers.focusedRowIndex) {
      handlers.setFocusedRowIndex(nextIndex);
    }
  };

  const tableElement = tableRef.current;
  if (tableElement) {
    tableElement.addEventListener('keydown', handleKeyDown);
    return () => tableElement.removeEventListener('keydown', handleKeyDown);
  }
}, [handlers, completedConditions]);
```

### 13.7 Focus Management for Dialogs

```jsx
// When opening dialog
useEffect(() => {
  if (isDialogOpen && dialogContentRef.current) {
    previousFocusRef.current = document.activeElement;
    setTimeout(() => {
      if (dialogContentRef.current) {
        dialogContentRef.current.focus();
      }
    }, 100);
  }
}, [isDialogOpen]);

// When closing dialog
const handleClose = useCallback(() => {
  setIsDialogOpen(false);
  setTimeout(() => {
    if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
      previousFocusRef.current.focus();
    } else if (triggerButtonRef.current) {
      triggerButtonRef.current.focus();
    }
    previousFocusRef.current = null;
  }, 100);
}, []);
```

### 13.8 ARIA Attributes

Ensure all components have proper ARIA attributes:

- **ActionBar:** `role="toolbar"`, `aria-label="Define conditions toolbar"`
- **Table Container:** `role="region"`, `aria-label="Query conditions table"`, `tabIndex={0}`
- **Table:** `role="table"`, `aria-label="Query conditions"`
- **Buttons:** `aria-label` for icon buttons, `aria-pressed` for toggles, `aria-disabled` for disabled
- **Inputs:** `aria-label`, `aria-describedby` for errors, `aria-invalid` for error states
- **Checkboxes:** `aria-checked`, `aria-label`

### 13.9 Skip Links

Add at the top of QueryBuilder component:

```jsx
<a href="#action-bar" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-blue-600 focus:text-white focus:rounded">
  Skip to action bar
</a>
<a href="#conditions-table" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-blue-600 focus:text-white focus:rounded">
  Skip to conditions table
</a>
<a href="#footer" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-blue-600 focus:text-white focus:rounded">
  Skip to footer
</a>
```

### 13.10 Key Implementation Files to Reference

For complete logic implementation, reference these files from the Material UI version:

1. **`src/components/QueryBuilder/useQueryBuilder.js`**
   - Complete state management
   - All event handlers
   - SQL generation integration
   - Validation logic

2. **`src/lib/utils/sqlGenerator.js`**
   - SQL generation algorithm
   - SQL escaping functions
   - Date/time formatting

3. **`src/lib/utils/sqlHelpers.js`**
   - `isRowComplete()` function
   - `sanitizeFilterName()` function
   - SQL escaping utilities

4. **`src/lib/constants/operators.js`**
   - `operatorMap` - Field type to operators mapping
   - `operatorSqlMap` - UI operator to SQL operator mapping
   - `mockSchemaTypes` - Field type definitions
   - `fieldSpecificOptions` - Dropdown options

5. **`src/lib/constants/schema.js`**
   - `mockHierarchicalSchema` - Hierarchical object structure
   - `mockSchema` - Flat schema structure

6. **`src/lib/constants/config.js`**
   - All MAX_* constants
   - Group color generation function

7. **`src/components/QueryBuilder/ActionBar/ActionBar.js`**
   - Global keyboard shortcuts implementation
   - Button layout and styling

8. **`src/components/QueryBuilder/ConditionsTable/ConditionsTable.js`**
   - Table keyboard navigation
   - Paste row scrolling logic

9. **`src/components/QueryBuilder/Footer/FooterSection.js`**
   - Filter preview dialog with focus management
   - Save/Run button implementation

### 13.11 Implementation Checklist

- [ ] Install all required shadcn/ui components
- [ ] Install lucide-react for icons
- [ ] Set up Tailwind CSS configuration
- [ ] Create custom input components (HierarchicalDropdown, MultiSelectDropdown, etc.)
- [ ] Implement useQueryBuilder hook with all state and handlers
- [ ] Create QueryBuilder main component
- [ ] Create ActionBar with keyboard shortcuts
- [ ] Create ConditionsTable with keyboard navigation
- [ ] Create ConditionRow with all cell types
- [ ] Create FooterSection with filter preview
- [ ] Implement all validations
- [ ] Add ARIA attributes throughout
- [ ] Test keyboard accessibility
- [ ] Test all functional requirements
- [ ] Test responsive design

---

**End of Document**

