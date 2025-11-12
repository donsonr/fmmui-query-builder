# Query Builder - Manual Test Cases for QA

**Version:** 1.0  
**Date:** November 1, 2024  
**Target Audience:** QA Engineers  
**Application:** Query Builder  
**Environment:** Development (https://filtermanager-12af0.web.app/)

---

## Table of Contents

1. [Test Environment Setup](#test-environment-setup)
2. [Test Prerequisites](#test-prerequisites)
3. [Test Execution Guidelines](#test-execution-guidelines)
4. [Test Cases by Feature](#test-cases-by-feature)
5. [Test Data](#test-data)
6. [Defect Reporting Template](#defect-reporting-template)

---

## Test Environment Setup

### 1.1 Prerequisites
- [ ] Application running at `https://filtermanager-12af0.web.app/`
- [ ] Browser: Chrome/Firefox/Edge (latest version)
- [ ] Screen reader installed (for accessibility testing): NVDA/JAWS/VoiceOver
- [ ] Test data prepared (see Test Data section)

### 1.2 Initial Setup Steps
1. Open browser and navigate to `https://filtermanager-12af0.web.app/`
2. Verify Query Builder page loads successfully
3. Verify no console errors (press F12, check Console tab)
4. Verify page title and main components are visible

---

## Test Prerequisites

### 2.1 Browser Compatibility

**Required Browsers for Testing:**
- **Chrome:** Latest version (primary browser)
- **Firefox:** Latest version
- **Edge:** Latest version
- **Safari:** Latest version (if Mac available)

**Browser Testing Requirements:**
- All test cases must be executed on **Chrome** (primary)
- Critical test cases (High Priority) must be executed on **Chrome, Firefox, and Edge**
- Accessibility test cases should be tested on **Chrome and Firefox** (best screen reader support)
- Performance test cases should be tested on **Chrome** (best DevTools)

**Browser-Specific Testing:**
- Document any browser-specific issues or differences
- Test on both Windows and Mac (if available) for Chrome/Firefox/Edge
- Test Safari on Mac for Mac-specific behavior

### 2.2 Device Testing Requirements

**Desktop Testing:**
- **Screen Resolutions:**
  - 1920×1080 (Full HD - Primary)
  - 1366×768 (Common laptop)
  - 1280×720 (Minimum)
  - 2560×1440 (2K - if available)
- **Operating Systems:**
  - Windows 10/11
  - macOS (if available)
  - Linux (if available)

**Tablet Testing:**
- **Tablet Devices:**
  - iPad (iOS) - if available
  - Android Tablet (Samsung Galaxy Tab, etc.) - if available
  - **Alternative:** Browser DevTools device emulation
- **Tablet Resolutions:**
  - 768×1024 (iPad portrait)
  - 1024×768 (iPad landscape)
  - 1024×1366 (iPad Pro portrait)
  - 1366×1024 (iPad Pro landscape)
- **Tablet Browsers:**
  - Safari (iPad)
  - Chrome (Android tablet)
  - Edge (if available)

**Cross-Device Testing Matrix:**
| Test Case Priority | Desktop | Tablet | Browsers Required |
|-------------------|---------|--------|-------------------|
| High Priority | ✅ Required | ✅ Required | Chrome, Firefox, Edge |
| Medium Priority | ✅ Required | ⚠️ Recommended | Chrome, Firefox |
| Low Priority | ✅ Required | ⚠️ Optional | Chrome |

### 2.3 Test Data
- Valid test objects: Users, Tickets, Products, Orders, Customers
- Valid test columns for each object
- Test filter names
- Test values (text, numbers, dates)

### 2.4 Test Tools
- Browser Developer Tools (F12)
- Screen Reader (for accessibility tests): NVDA (Windows), JAWS (Windows), VoiceOver (Mac)
- Screenshot tool (for defect reporting)
- Browser DevTools Device Emulation (for tablet testing if physical device unavailable)

---

## Test Execution Guidelines

### 3.1 Cross-Browser Testing Process

**For Each Test Case:**
1. **Primary Browser (Chrome):** Execute all test cases on Chrome first
2. **Cross-Browser Verification:** For High Priority test cases, verify on Firefox and Edge
3. **Document Browser Differences:** Note any browser-specific behaviors or issues
4. **Browser-Specific Notes:** Document which browser was used for each test execution

**Browser Testing Checklist:**
- [ ] Tested on Chrome (Latest)
- [ ] Tested on Firefox (Latest) - Required for High Priority
- [ ] Tested on Edge (Latest) - Required for High Priority
- [ ] Tested on Safari (Latest) - If Mac available
- [ ] Documented any browser-specific issues

### 3.2 Cross-Device Testing Process

**Desktop Testing:**
- Execute all test cases on desktop (minimum 1280×720 resolution)
- Test on primary resolution (1920×1080)
- Document screen resolution used

**Tablet Testing:**
- Execute High Priority test cases on tablet (physical device or emulation)
- Test in both portrait and landscape orientations
- Document tablet device/browser used
- Document orientation (portrait/landscape)

**Device Testing Checklist:**
- [ ] Tested on Desktop (1920×1080 or higher)
- [ ] Tested on Tablet (Physical device or emulation) - Required for High Priority
- [ ] Tested in Portrait orientation (Tablet)
- [ ] Tested in Landscape orientation (Tablet)
- [ ] Documented device specifications

### 3.3 Test Execution Process
1. Read the test case completely before execution
2. Note browser and device requirements
3. Execute steps in order
4. Document actual results
5. Document browser and device used
6. Take screenshots for defects (include browser/device info)
7. Mark test case as Pass/Fail/Blocked
8. Report defects using the template provided (include browser/device details)

### 3.4 Test Status Definitions
- **PASS:** Test case executed successfully, actual result matches expected result
- **FAIL:** Test case executed, actual result does not match expected result
- **BLOCKED:** Test case cannot be executed due to blocking issue
- **NOT TESTED:** Test case not yet executed
- **BROWSER-SPECIFIC:** Test passes on some browsers but fails on others (document which browsers)

### 3.5 Test Case Format
Each test case includes:
- **Test Case ID:** Unique identifier
- **Test Case Name:** Descriptive name
- **Priority:** High/Medium/Low
- **Device:** Desktop/Tablet/Desktop + Tablet
- **Browsers Required:** Chrome/Chrome+Firefox+Edge/All
- **Preconditions:** What must be true before test
- **Test Steps:** Step-by-step instructions
- **Expected Result:** What should happen
- **Actual Result:** (To be filled by QA)
- **Browser Used:** (Document which browser(s) tested)
- **Device Used:** (Document device/resolution used)
- **Status:** Pass/Fail/Blocked/Not Tested/Browser-Specific
- **Screenshots:** (Attach if failed - include browser/device info)

---

## Test Cases by Feature

### ⚠️ Implementation Status Note

**The following features are NOT currently implemented in the codebase and their test cases should be marked as NOT APPLICABLE:**

1. **Undo/Redo Functionality** - No undo/redo implementation found
   - TC-055: Undo Delete
   - TC-069: Undo Group/Ungroup
   - TC-090: Redo Functionality

2. **Backend Integration** - Save/Run only use `console.log`, no actual API calls
   - TC-051: Reload State Persistence - Unsaved Filters Clear (no autosave)
   - TC-052: Reload State Persistence - Saved Filters Reload (no backend persistence)
   - TC-053: Network Error Handling - Failed Save Operation (no API calls)
   - TC-054: Network Error Handling - Failed Run Operation (no API calls)
   - TC-067: Concurrency / Save Conflict (no backend storage)
   - TC-068: Filter Version Update (no versioning system)
   - TC-075: Backend Callback Validation - Save Payload Structure (only console.log)
   - TC-076: Backend Callback Validation - Run Payload Structure (only console.log)
   - TC-077: Backend Callback Validation - Invalid Payload Handling (only console.log)
   - TC-078: Filter List or History Retrieval - List Accuracy (no filter list feature)
   - TC-079: Filter List or History Retrieval - Selection and Restoration (no filter list feature)
   - TC-080: Versioned Changes - Save as New Filter (no filter management)
   - TC-081: Versioned Changes - Version History (no versioning system)
   - TC-091: Backend Timeout/Retry Behavior (no API calls)

**Implemented Features:**
- ✅ Add/Delete/Copy/Paste conditions
- ✅ Group/Ungroup functionality
- ✅ Filter Preview (SQL generation)
- ✅ Archive Data Toggle
- ✅ Keyboard shortcuts
- ✅ Accessibility features
- ✅ Performance validations
- ✅ Security validations (XSS, SQL Injection prevention)
- ✅ Touch/Tablet support (UI responsive)

---

## TC-001: Application Launch and Initial State

**Priority:** High  
**Category:** Smoke Test

### Preconditions
- Application is running at https://filtermanager-12af0.web.app/

### Test Steps
1. Open browser and navigate to https://filtermanager-12af0.web.app/
2. Wait for page to load completely
3. Observe the Query Builder interface

### Expected Results
- ✅ Page loads without errors
- ✅ Query Builder interface is visible
- ✅ Action Bar is visible at the top
- ✅ Conditions Table is visible in the middle
- ✅ Footer Section is visible at the bottom
- ✅ At least one condition row is present by default
- ✅ No console errors in browser DevTools

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-002: Add New Condition

**Priority:** High  
**Category:** Functional - Condition Management

### Preconditions
- Application is loaded
- Query Builder is visible

### Test Steps
1. Count the number of condition rows currently visible
2. Click the "Add" button (blue button with + icon) in the Action Bar
3. Observe the conditions table

### Expected Results
- ✅ A new empty condition row is added to the table
- ✅ New row count = previous count + 1
- ✅ New row has default values:
  - Object: Empty (dropdown)
  - Column: Empty (dropdown, disabled)
  - Operator: '=' (selected)
  - Value: Empty (input, disabled)
  - Grouping: 'AND' (selected)
  - Checkbox: Unchecked, disabled

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-003: Add Condition - Keyboard Shortcut

**Priority:** Medium  
**Category:** Functional - Keyboard Navigation

### Preconditions
- Application is loaded
- Focus is NOT in an input field

### Test Steps
1. Count the number of condition rows currently visible
2. Press `Ctrl + A` (Windows) or `Cmd + A` (Mac)
3. Observe the conditions table

### Expected Results
- ✅ A new empty condition row is added
- ✅ Shortcut works as expected
- ✅ No error messages appear

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-004: Select Object from Hierarchical Dropdown

**Priority:** High  
**Category:** Functional - Condition Configuration

### Preconditions
- Application is loaded
- At least one empty condition row exists

### Test Steps
1. Click on the Object dropdown in the first condition row
2. Observe the dropdown menu
3. Navigate through the hierarchical structure (e.g., Users > User Details > Identity)
4. Select "Users" object
5. Observe the Column dropdown

### Expected Results
- ✅ Dropdown opens showing hierarchical structure
- ✅ Navigation through hierarchy works correctly
- ✅ Object "Users" is selected successfully
- ✅ Column dropdown becomes enabled
- ✅ Column dropdown shows columns for "Users" object
- ✅ Object value displays "Users" in the dropdown

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-005: Select Column from Searchable Dropdown

**Priority:** High  
**Category:** Functional - Condition Configuration

### Preconditions
- Object is selected (e.g., "Users")
- Column dropdown is enabled

### Test Steps
1. Click on the Column dropdown
2. Type "Email" in the search box
3. Observe filtered results
4. Select "Email" column
5. Observe the Operator dropdown

### Expected Results
- ✅ Column dropdown opens with search functionality
- ✅ Search filters columns correctly
- ✅ "Email" appears in filtered results
- ✅ Column "Email" is selected successfully
- ✅ Operator dropdown becomes enabled
- ✅ Operator dropdown shows appropriate operators for text field type
- ✅ Column value displays "Email" in the dropdown

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-006: Select Operator

**Priority:** High  
**Category:** Functional - Condition Configuration

### Preconditions
- Object and Column are selected (e.g., Users.Email)
- Operator dropdown is enabled

### Test Steps
1. Click on the Operator dropdown
2. Observe available operators
3. Select "contains" operator
4. Observe the Value input field

### Expected Results
- ✅ Operator dropdown opens showing operators:
  - For text fields: =, contains, does not contain, starts with, ends with, is null
  - Operators match the field type
- ✅ "contains" operator is selected successfully
- ✅ Value input field becomes enabled
- ✅ Value input shows appropriate type (TextField for text fields)
- ✅ Operator value displays "contains" in the dropdown

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-007: Enter Value in Text Field

**Priority:** High  
**Category:** Functional - Condition Configuration

### Preconditions
- Object, Column, and Operator are selected (e.g., Users.Email contains)
- Value input is enabled

### Test Steps
1. Click on the Value input field
2. Type "test@example.com"
3. Press Tab or click outside the field
4. Observe SQL generation (in footer or preview)

### Expected Results
- ✅ Value input accepts text input
- ✅ "test@example.com" is entered successfully
- ✅ Value displays correctly in the input field
- ✅ SQL query is generated automatically (after 250ms debounce)
- ✅ SQL query contains: `"Users"."Email" Like '%test@example.com%'`
- ✅ Condition row is marked as complete (checkbox becomes enabled)

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-008: Select Multiple Values for IN Operator (Dropdown Field)

**Priority:** High  
**Category:** Functional - Condition Configuration

### Preconditions
- Select Object: "Tickets"
- Select Column: "Status" (dropdown field)
- Select Operator: "in"

### Test Steps
1. Click on the Value input field (should show MultiSelectDropdown)
2. Observe the dropdown with chips interface
3. Type "New" in the search box
4. Select "New" from the dropdown
5. Type "Open" in the search box
6. Select "Open" from the dropdown
7. Observe selected values displayed as chips
8. Click outside to close dropdown

### Expected Results
- ✅ MultiSelectDropdown opens with search functionality
- ✅ Selected values appear as chips
- ✅ Multiple values can be selected
- ✅ Chips can be removed by clicking X icon
- ✅ Selected values: ["New", "Open"]
- ✅ SQL query contains: `"Tickets"."Status" In ('New', 'Open')`

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-009: IS NULL Operator - Yes/No Toggle

**Priority:** High  
**Category:** Functional - Condition Configuration

### Preconditions
- Select Object: "Users"
- Select Column: "Phone"
- Select Operator: "is null"

### Test Steps
1. Observe the Value input field (should show ToggleButtonGroup)
2. Click "Yes" button
3. Observe SQL generation
4. Click "No" button
5. Observe SQL generation

### Expected Results
- ✅ Value input shows ToggleButtonGroup with "Yes" and "No" options
- ✅ "Yes" button can be selected
- ✅ When "Yes" selected: SQL contains `"Users"."Phone" Is Null`
- ✅ "No" button can be selected
- ✅ When "No" selected: SQL contains `"Users"."Phone" Is Not Null`
- ✅ Only one option can be selected at a time

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-010: Date Operator - Single Date Selection

**Priority:** High  
**Category:** Functional - Condition Configuration

### Preconditions
- Select Object: "Tickets"
- Select Column: "Creation Date" (date field)
- Select Operator: "on"

### Test Steps
1. Observe the Value input field (should show DateTimePicker)
2. Click on Date input field
3. Enter date: "01/15/2024"
4. Click on Time input field (if available)
5. Enter time: "09:00 AM"
6. Observe SQL generation

### Expected Results
- ✅ DateTimePicker component is displayed
- ✅ Date can be entered in MM/DD/YYYY format
- ✅ Time can be entered (if applicable)
- ✅ Date and time are accepted
- ✅ SQL query contains formatted date: `'2024-01-15 09:00:00'` or similar
- ✅ SQL contains: `"Tickets"."Creation Date" = '2024-01-15 09:00:00'`

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-011: Date Operator - Date Range (BETWEEN)

**Priority:** High  
**Category:** Functional - Condition Configuration

### Preconditions
- Select Object: "Tickets"
- Select Column: "Creation Date"
- Select Operator: "between"

### Test Steps
1. Observe the Value input field (should show DateTimeRangeInput)
2. Enter Start Date: "01/01/2024"
3. Enter Start Time: "09:00 AM"
4. Enter End Date: "12/31/2024"
5. Enter End Time: "06:00 PM"
6. Observe SQL generation

### Expected Results
- ✅ DateTimeRangeInput component is displayed with two date/time inputs
- ✅ Start date and time can be entered
- ✅ End date and time can be entered
- ✅ Dates are accepted correctly
- ✅ SQL query contains: `"Tickets"."Creation Date" Between '2024-01-01 09:00:00' AND '2024-12-31 18:00:00'`

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-012: Select Condition (Checkbox)

**Priority:** Medium  
**Category:** Functional - Condition Management

### Preconditions
- At least one condition row is complete (has object, column, operator, value)

### Test Steps
1. Locate a complete condition row
2. Click the checkbox in the first column
3. Observe the row appearance
4. Click the checkbox again to deselect
5. Observe the row appearance

### Expected Results
- ✅ Checkbox in incomplete rows is disabled (cannot be clicked)
- ✅ Checkbox in complete rows is enabled
- ✅ When checked: Row background changes to blue (`rgb(239 246 255)`)
- ✅ When checked: Checkbox shows checked state
- ✅ When unchecked: Row background returns to normal
- ✅ Multiple rows can be selected simultaneously

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-013: Delete Selected Conditions

**Priority:** High  
**Category:** Functional - Condition Management

### Preconditions
- At least 3 complete condition rows exist
- 2 conditions are selected

### Test Steps
1. Select 2 condition rows using checkboxes
2. Observe Delete button in Action Bar (should be enabled)
3. Click Delete button (red button with trash icon)
4. Observe the conditions table

### Expected Results
- ✅ Delete button is enabled when conditions are selected
- ✅ Delete button is disabled when no conditions are selected
- ✅ Selected conditions are removed from the table
- ✅ Remaining conditions are still visible
- ✅ Condition count decreases by number of deleted conditions
- ✅ Associated groups are also removed (if applicable)

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-014: Delete Selected Conditions - Keyboard Shortcut

**Priority:** Medium  
**Category:** Functional - Keyboard Navigation

### Preconditions
- At least 2 complete condition rows exist
- 2 conditions are selected
- Focus is NOT in an input field

### Test Steps
1. Select 2 condition rows using checkboxes
2. Press `Delete` key (or `Backspace` key)
3. Observe the conditions table

### Expected Results
- ✅ Selected conditions are deleted
- ✅ Keyboard shortcut works as expected
- ✅ No error messages appear

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-015: Copy Selected Conditions

**Priority:** High  
**Category:** Functional - Copy/Paste

### Preconditions
- At least 3 complete condition rows exist
- 2 conditions are selected

### Test Steps
1. Select 2 complete condition rows using checkboxes
2. Observe Copy button in Action Bar (should be enabled)
3. Click Copy button (blue button with copy icon)
4. Observe notification message
5. Observe paste row appearance

### Expected Results
- ✅ Copy button is enabled when complete conditions are selected
- ✅ Copy button is disabled when no conditions or incomplete conditions are selected
- ✅ Green notification appears: "2 row(s) copied"
- ✅ Notification auto-dismisses after 3 seconds
- ✅ Paste row appears below the last condition
- ✅ Paste row shows: "Paste 2 copied row(s) here"
- ✅ Cancel Copy button appears in Action Bar

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-016: Copy Selected Conditions - Keyboard Shortcut

**Priority:** Medium  
**Category:** Functional - Keyboard Navigation

### Preconditions
- At least 2 complete condition rows exist
- 2 conditions are selected
- Focus is NOT in an input field

### Test Steps
1. Select 2 complete condition rows using checkboxes
2. Press `Ctrl + C` (Windows) or `Cmd + C` (Mac)
3. Observe notification and paste row

### Expected Results
- ✅ Copy operation executes via keyboard shortcut
- ✅ Notification appears
- ✅ Paste row appears
- ✅ Shortcut works as expected

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-017: Paste Copied Conditions

**Priority:** High  
**Category:** Functional - Copy/Paste

### Preconditions
- Conditions have been copied (TC-015 or TC-016 completed)
- Paste row is visible

### Test Steps
1. Observe paste row showing "Paste X copied row(s) here"
2. Click on the paste row
3. Observe the conditions table
4. Verify pasted conditions

### Expected Results
- ✅ Paste row is clickable
- ✅ Copied conditions are inserted at paste position
- ✅ Pasted conditions have same values as original
- ✅ Pasted conditions receive new unique IDs
- ✅ Original conditions remain unchanged
- ✅ Condition count increases by number of pasted conditions
- ✅ Paste row disappears after paste

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-018: Cancel Copy Operation

**Priority:** Medium  
**Category:** Functional - Copy/Paste

### Preconditions
- Conditions have been copied
- Paste row is visible
- Cancel Copy button is visible

### Test Steps
1. Click Cancel Copy button (red button with X icon) in Action Bar
2. Observe clipboard state
3. Observe paste row

### Expected Results
- ✅ Cancel Copy button clears clipboard
- ✅ Paste row disappears
- ✅ Cancel Copy button disappears
- ✅ Copy notification clears
- ✅ Clipboard is null

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-019: Cancel Copy Operation - Escape Key

**Priority:** Medium  
**Category:** Functional - Keyboard Navigation

### Preconditions
- Conditions have been copied
- Paste row is visible
- Focus is NOT in an input field

### Test Steps
1. Press `Escape` key
2. Observe clipboard state and paste row

### Expected Results
- ✅ Copy operation is cancelled
- ✅ Paste row disappears
- ✅ Cancel Copy button disappears
- ✅ Keyboard shortcut works as expected

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-020: Create Group from Selected Conditions

**Priority:** High  
**Category:** Functional - Grouping

### Preconditions
- At least 3 complete condition rows exist
- 3 consecutive conditions are selected

### Test Steps
1. Select 3 consecutive condition rows (rows 1, 2, 3)
2. Observe Group button in Action Bar (should be enabled)
3. Click Group button (blue button with playlist-add icon)
4. Observe parentheses around selected conditions
5. Observe color of parentheses

### Expected Results
- ✅ Group button is enabled when 2+ conditions are selected
- ✅ Group button is disabled when less than 2 conditions are selected
- ✅ Parentheses appear around selected conditions
- ✅ Opening parenthesis appears before first selected condition
- ✅ Closing parenthesis appears after last selected condition
- ✅ Parentheses have a unique color (for visual identification)
- ✅ SQL query shows parentheses: `(condition1 AND condition2 AND condition3)`

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-021: Create Group - Keyboard Shortcut

**Priority:** Medium  
**Category:** Functional - Keyboard Navigation

### Preconditions
- At least 2 complete condition rows exist
- 2 conditions are selected
- Focus is NOT in an input field

### Test Steps
1. Select 2 condition rows using checkboxes
2. Press `Ctrl + G` (Windows) or `Cmd + G` (Mac)
3. Observe parentheses

### Expected Results
- ✅ Group is created via keyboard shortcut
- ✅ Parentheses appear around selected conditions
- ✅ Shortcut works as expected

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-022: Create Nested Groups

**Priority:** High  
**Category:** Functional - Grouping

### Preconditions
- At least 5 complete condition rows exist

### Test Steps
1. Select conditions 1, 2, 3 and create a group
2. Select conditions 2, 3, 4 and create a nested group
3. Observe nested parentheses

### Expected Results
- ✅ Nested groups can be created
- ✅ Parentheses are properly nested
- ✅ Each group has a different color
- ✅ SQL query shows nested parentheses correctly
- ✅ Maximum nesting depth is 10 levels

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-023: Prevent Overlapping Groups

**Priority:** High  
**Category:** Functional - Grouping Validation

### Preconditions
- At least 5 complete condition rows exist
- One group already exists (conditions 1-3)

### Test Steps
1. Create a group with conditions 1-3
2. Try to create another group with conditions 2-4 (overlapping)
3. Observe error message

### Expected Results
- ✅ Overlapping group creation is prevented
- ✅ Error message appears: "Cannot create overlapping groups. Groups must be fully nested or completely separate."
- ✅ Error notification is red
- ✅ Error auto-dismisses after 5 seconds
- ✅ New group is not created

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-024: Maximum Group Nesting Depth Validation

**Priority:** Medium  
**Category:** Functional - Performance Validation

### Preconditions
- At least 12 complete condition rows exist

### Test Steps
1. Create nested groups up to depth 10
2. Try to create 11th level of nesting
3. Observe error message

### Expected Results
- ✅ Error message appears: "Maximum nesting depth of 10 levels exceeded."
- ✅ 11th level group is not created
- ✅ Error notification is displayed

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-025: Remove Group (Ungroup)

**Priority:** Medium  
**Category:** Functional - Grouping

### Preconditions
- At least one group exists

### Test Steps
1. Select conditions that are part of a group
2. Observe Ungroup button in Action Bar (should be enabled)
3. Click Ungroup button (blue button with playlist-remove icon)
4. Observe parentheses

### Expected Results
- ✅ Ungroup button is enabled when grouped conditions are selected
- ✅ Ungroup button is disabled when no grouped conditions are selected
- ✅ Parentheses are removed from selected conditions
- ✅ Group is removed from groups list
- ✅ SQL query no longer shows parentheses for ungrouped conditions

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-026: Change Grouping Operator (AND/OR)

**Priority:** Medium  
**Category:** Functional - Condition Configuration

### Preconditions
- At least 2 complete condition rows exist
- First condition has grouping toggle enabled

### Test Steps
1. Locate a complete condition row (not the last one)
2. Click on the Grouping toggle (AND/OR) in the last column
3. Toggle between AND and OR
4. Observe SQL generation

### Expected Results
- ✅ Grouping toggle is enabled for complete rows (except last row)
- ✅ Grouping toggle is disabled for incomplete rows
- ✅ Grouping toggle is disabled for last complete row
- ✅ Toggle switches between AND and OR
- ✅ SQL query updates to reflect grouping operator
- ✅ Example: `condition1 OR condition2` when OR is selected

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-027: Filter Name Input

**Priority:** High  
**Category:** Functional - Filter Management

### Preconditions
- Application is loaded
- Footer section is visible

### Test Steps
1. Locate Filter Name input field in footer
2. Click on the input field
3. Type "High Priority Interactions"
4. Press Tab or click outside
5. Observe the input value

### Expected Results
- ✅ Filter Name input field is visible in footer
- ✅ Input accepts text
- ✅ "High Priority Interactions" is entered successfully
- ✅ Input value displays correctly
- ✅ Maximum length is 255 characters (enforced)

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-028: Filter Name - Maximum Length Validation

**Test Case ID:** TC-028  
**Test Case Name:** Filter Name - Maximum Length Validation  
**Priority:** High  
**Category:** Functional - Input Validation  
**Device:** Desktop + Tablet  
**Browsers Required:** Chrome, Firefox, Edge

### Preconditions
- Filter Name input field is visible
- At least one complete condition exists

### Test Steps
1. Click on Filter Name input field
2. Type a string longer than 60 characters
3. Observe input behavior when reaching 60 characters
4. Try pasting text longer than 60 characters
5. Attempt to save with filter name longer than 60 characters

### Expected Results
- ✅ Input prevents entry beyond 60 characters (maxLength attribute)
- ✅ Error message appears: "Filter name is too long. Maximum length is 60 characters."
- ✅ Pasting text longer than 60 characters truncates to 60 characters
- ✅ Save operation prevented if filter name exceeds 60 characters
- ✅ Error message clears after appropriate action

### Actual Result
_To be filled by QA_

### Browser Used
_Chrome / Firefox / Edge_

### Device Used
_Desktop (resolution) / Tablet (device/orientation)_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach screenshots showing filter name field with 60+ characters and error message_

### Notes
_Verify that the 60 character limit is enforced consistently. Test on both desktop and tablet devices. Note: This test case has been updated to reflect the current 60 character limit (previously tested 255 characters)._

---

## TC-029: Filter Name - XSS Prevention

**Priority:** Critical  
**Category:** Security - XSS Prevention

### Preconditions
- Filter Name input field is visible

### Test Steps
1. Click on Filter Name input field
2. Enter XSS payload: `<img src=x onerror=alert(1)>Test Filter`
3. Save or run the filter
4. Observe filter name display

### Expected Results
- ✅ XSS payload is sanitized
- ✅ HTML tags are removed or escaped
- ✅ Filter name displays as plain text: "Test Filter" (without script tags)
- ✅ No script execution occurs
- ✅ No alert popup appears

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-030: Save Filter - Valid Data

**Priority:** High  
**Category:** Functional - Filter Management

### Preconditions
- At least one complete condition exists
- Filter name is entered: "Test Filter"

### Test Steps
1. Complete at least one condition (object, column, operator, value)
2. Enter filter name: "Test Filter"
3. Click Save button (outlined blue button in footer)
4. Observe any callback or success message

### Expected Results
- ✅ Save button is enabled
- ✅ Save operation executes successfully
- ✅ If onSave callback provided: callback is triggered with:
  - conditions array
  - groups array
  - filterName: "Test Filter"
  - sql: generated SQL query
- ✅ No error messages appear

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-031: Save Filter - Empty Filter Name Validation

**Priority:** High  
**Category:** Functional - Validation

### Preconditions
- At least one complete condition exists
- Filter name is empty

### Test Steps
1. Complete at least one condition
2. Leave filter name empty
3. Click Save button
4. Observe error message

### Expected Results
- ✅ Error message appears: "Filter name cannot be blank."
- ✅ Error notification is red
- ✅ Error auto-dismisses after 5 seconds
- ✅ Save operation does not execute
- ✅ onSave callback is not triggered

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-032: Save Filter - Incomplete Conditions Validation

**Priority:** High  
**Category:** Functional - Validation

### Preconditions
- At least one incomplete condition exists
- Filter name is entered

### Test Steps
1. Create a condition but leave value empty
2. Enter filter name: "Test Filter"
3. Click Save button
4. Observe error message

### Expected Results
- ✅ Error message appears: "All rows must be complete or cleared."
- ✅ Error notification is red
- ✅ Save operation does not execute

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-033: Run Filter - Valid Data

**Priority:** High  
**Category:** Functional - Filter Management

### Preconditions
- At least one complete condition exists
- Filter name is entered: "Test Filter"

### Test Steps
1. Complete at least one condition
2. Enter filter name: "Test Filter"
3. Click Run button (contained blue button in footer)
4. Observe any callback or execution

### Expected Results
- ✅ Run button is enabled
- ✅ Run operation executes successfully
- ✅ If onRun callback provided: callback is triggered with:
  - conditions array
  - groups array
  - filterName: "Test Filter"
  - sql: generated SQL query
- ✅ No error messages appear

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-034: Run Filter - Validation Errors

**Priority:** High  
**Category:** Functional - Validation

### Preconditions
- Same as TC-031 and TC-032

### Test Steps
1. Try to run without filter name
2. Try to run with incomplete conditions
3. Observe error messages

### Expected Results
- ✅ Same validation errors as Save operation
- ✅ Run operation does not execute when validation fails

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-035: Filter Preview - Open Popover

**Priority:** Medium  
**Category:** Functional - SQL Preview

### Preconditions
- At least one complete condition exists
- SQL query is generated

### Test Steps
1. Complete at least one condition to generate SQL
2. Click Filter Preview button (outlined blue button in footer)
3. Observe popover appearance

### Expected Results
- ✅ Filter Preview button is enabled when SQL exists
- ✅ Filter Preview button is disabled when no SQL
- ✅ Popover opens positioned bottom-right of button
- ✅ Popover shows SQL query with colored parentheses
- ✅ Popover has close button (X icon)
- ✅ Popover max width: 1115px, max height: 40vh

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-036: Filter Preview - Close Popover

**Priority:** Medium  
**Category:** Functional - SQL Preview

### Preconditions
- Filter Preview popover is open

### Test Steps
1. Click close button (X icon) in popover
2. Press Escape key
3. Click outside popover (if applicable)
4. Observe popover closes

### Expected Results
- ✅ Close button closes popover
- ✅ Escape key closes popover
- ✅ Focus returns to Filter Preview button after closing
- ✅ Popover is no longer visible

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-037: SQL Preview - Colored Parentheses

**Priority:** Low  
**Category:** Functional - SQL Preview

### Preconditions
- Filter Preview popover is open
- SQL query contains groups (parentheses)

### Test Steps
1. Open Filter Preview popover
2. Observe SQL query display
3. Verify parentheses are color-coded

### Expected Results
- ✅ Parentheses in SQL preview match visual grouping colors
- ✅ Each group has a unique color
- ✅ Colors are visible and distinct
- ✅ HTML is properly sanitized (no script execution)

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-038: Archive Data Toggle

**Priority:** Medium  
**Category:** Functional - Archive Data

### Preconditions
- Application is loaded
- Action Bar is visible

### Test Steps
1. Locate Archive Data toggle button (storage icon) in Action Bar
2. Click the toggle button
3. Observe button state change
4. Click again to toggle off
5. Observe button state change

### Expected Results
- ✅ Toggle button is always enabled
- ✅ When enabled: Button background is blue (`rgb(37 99 235)`)
- ✅ When disabled: Button background is light blue (`rgb(219 234 254)`)
- ✅ Toggle state persists
- ✅ Visual indication is clear

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-039: Maximum Conditions Limit

**Priority:** Medium  
**Category:** Performance - Limits

### Preconditions
- Application is loaded

### Test Steps
1. Add conditions repeatedly using Add button
2. Count conditions as you add
3. Try to add 101st condition
4. Observe behavior

### Expected Results
- ✅ Up to 100 conditions can be added
- ✅ 101st condition addition is prevented or shows error
- ✅ Error message: "Maximum conditions limit reached" (if applicable)
- ✅ Application remains responsive

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-040: Maximum String Value Length

**Priority:** Medium  
**Category:** Performance - Limits

### Preconditions
- Condition with text value input is ready

### Test Steps
1. Complete a condition with text field (e.g., Users.Email contains)
2. Try to enter value longer than 10,000 characters
3. Observe input behavior

### Expected Results
- ✅ Input accepts up to 10,000 characters
- ✅ Input prevents entry beyond 10,000 characters (maxLength attribute)
- ✅ Or shows error if exceeded: "Value exceeds maximum length of 10,000 characters"

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-041: Maximum IN Clause Items

**Priority:** Medium  
**Category:** Performance - Limits

### Preconditions
- Condition with IN operator and dropdown field (e.g., Tickets.Status in)

### Test Steps
1. Select Tickets.Status with IN operator
2. Try to add more than 1,000 items to IN clause
3. Observe behavior

### Expected Results
- ✅ Up to 1,000 items can be added
- ✅ Items beyond 1,000 are truncated with warning
- ✅ Or error shown: "Maximum IN clause items limit exceeded"
- ✅ SQL query contains maximum 1,000 items

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-042: SQL Injection Prevention - String Values

**Priority:** Critical  
**Category:** Security - SQL Injection

### Preconditions
- Condition with text value input is ready

### Test Steps
1. Complete a condition: Users.Email = 
2. Enter SQL injection payload: `test'; DROP TABLE users; --`
3. Generate SQL
4. Observe SQL output

### Expected Results
- ✅ SQL injection payload is escaped
- ✅ Single quotes are doubled: `''`
- ✅ Generated SQL: `"Users"."Email" = 'test''; DROP TABLE users; --'`
- ✅ Payload is safely enclosed in quotes
- ✅ No SQL injection occurs

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-043: SQL Injection Prevention - Identifiers

**Priority:** Critical  
**Category:** Security - SQL Injection

### Preconditions
- Condition configuration ready

### Test Steps
1. Verify object and column names are quoted in SQL
2. Generate SQL with various object/column names
3. Observe SQL output format

### Expected Results
- ✅ All identifiers are double-quoted: `"Object"."Column"`
- ✅ Special characters in identifiers are handled safely
- ✅ SQL format: `"Users"."Email"` not `Users.Email`

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-044: Keyboard Navigation - Table Rows

**Priority:** High  
**Category:** Accessibility - Keyboard Navigation

### Preconditions
- At least 3 complete condition rows exist
- Focus is on conditions table

### Test Steps
1. Focus on conditions table (click on table or press Tab)
2. Press Arrow Down key
3. Press Arrow Up key
4. Press Space key on focused row
5. Press Enter key on focused row

### Expected Results
- ✅ Arrow Down moves focus to next row
- ✅ Arrow Up moves focus to previous row
- ✅ Space toggles row selection
- ✅ Enter focuses first input in row
- ✅ Focus wraps at table boundaries
- ✅ Focus indicator is visible (blue outline)

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-045: Keyboard Navigation - Global Shortcuts

**Priority:** High  
**Category:** Accessibility - Keyboard Navigation

### Preconditions
- Application is loaded
- Focus is NOT in an input field

### Test Steps
1. Press Ctrl+A (Windows) or Cmd+A (Mac)
2. Press Ctrl+C (with conditions selected)
3. Press Ctrl+G (with conditions selected)
4. Press Delete (with conditions selected)
5. Press Escape (with clipboard active)

### Expected Results
- ✅ Ctrl/Cmd+A adds condition
- ✅ Ctrl/Cmd+C copies selected conditions
- ✅ Ctrl/Cmd+G groups selected conditions
- ✅ Delete removes selected conditions
- ✅ Escape cancels copy operation
- ✅ Shortcuts are disabled when typing in inputs

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-046: Focus Management - Popover

**Priority:** High  
**Category:** Accessibility - Focus Management

### Preconditions
- Filter Preview button is enabled

### Test Steps
1. Click Filter Preview button
2. Observe focus movement
3. Press Tab key multiple times
4. Press Escape key
5. Observe focus return

### Expected Results
- ✅ Focus moves to popover content when opened
- ✅ Focus is trapped within popover (Tab cycles within)
- ✅ Escape closes popover
- ✅ Focus returns to Filter Preview button after closing

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-047: ARIA Attributes - Roles

**Priority:** High  
**Category:** Accessibility - ARIA

### Preconditions
- Application is loaded
- Browser DevTools available

### Test Steps
1. Open browser DevTools (F12)
2. Inspect DOM elements
3. Verify ARIA roles are present:
   - Main container: role="application"
   - Action bar: role="toolbar"
   - Table: role="region"
   - Popover: role="dialog"
   - Rows: role="row"

### Expected Results
- ✅ All required ARIA roles are present
- ✅ Roles are correctly assigned
- ✅ Roles match element semantics

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-048: ARIA Attributes - Labels

**Priority:** High  
**Category:** Accessibility - ARIA

### Preconditions
- Application is loaded
- Browser DevTools available

### Test Steps
1. Open browser DevTools (F12)
2. Inspect interactive elements (buttons, inputs, dropdowns)
3. Verify aria-label attributes are present

### Expected Results
- ✅ All interactive elements have aria-label
- ✅ Labels are descriptive and clear
- ✅ Labels match element purpose

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-049: Screen Reader - Basic Navigation

**Priority:** High  
**Category:** Accessibility - Screen Reader

### Preconditions
- Screen reader installed (NVDA/JAWS/VoiceOver)
- Application is loaded

### Test Steps
1. Enable screen reader
2. Navigate through application using screen reader commands
3. Listen to announcements
4. Verify all content is announced

### Expected Results
- ✅ All content is announced by screen reader
- ✅ Interactive elements are identified
- ✅ State changes are announced
- ✅ Error messages are announced
- ✅ Navigation is logical

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-050: Skip Links

**Priority:** Medium  
**Category:** Accessibility - Skip Links

### Preconditions
- Application is loaded

### Test Steps
1. Press Tab key when page loads
2. Observe skip links appear
3. Click on skip link: "Skip to toolbar"
4. Click on skip link: "Skip to conditions table"
5. Click on skip link: "Skip to footer actions"

### Expected Results
- ✅ Skip links appear when focused (keyboard navigation)
- ✅ Skip links are hidden visually but accessible
- ✅ Skip links navigate to correct sections
- ✅ Focus moves to target section

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## Test Data

### Valid Test Objects
- Users
- Tickets
- Products
- Orders
- Customers
- Employees
- Categories

### Valid Test Columns
- **Users:** Email, Name, Phone, Created At
- **Tickets:** Status, Priority, Ticket Id, Creation Date
- **Products:** Product Name, Price, Stock Quantity
- **Orders:** Total Amount, Order Date, Status

### Test Values
- **Text:** "test@example.com", "John Doe", "IT Department"
- **Numbers:** "100", "12345", "1000.50"
- **Dates:** "01/15/2024", "12/31/2024"
- **Dropdown Values:** ["New", "Open", "In Progress"] (for Tickets.Status)

### Test Filter Names
- "High Priority Interactions"
- "Test Filter 1"
- "Customer Email Filter"
- "Date Range Filter"

---

## Defect Reporting Template

### Defect #XXX

**Test Case ID:** TC-XXX  
**Test Case Name:** [Test case name]  
**Priority:** High/Medium/Low  
**Severity:** Critical/High/Medium/Low  
**Status:** New/In Progress/Fixed/Closed

**Environment:**
- Browser: [Chrome/Firefox/Edge] Version [X.X]
- OS: [Windows/Mac/Linux] Version [X.X]
- Application URL: https://filtermanager-12af0.web.app/

**Steps to Reproduce:**
1. [Step 1]
2. [Step 2]
3. [Step 3]

**Expected Result:**
[What should happen]

**Actual Result:**
[What actually happened]

**Screenshots:**
[Attach screenshots]

**Console Errors:**
[Any console errors from DevTools]

**Additional Notes:**
[Any other relevant information]

---

## Test Execution Summary

**Tester Name:** ________________  
**Date:** ________________  
**Environment:** ________________

| Test Case ID | Status | Notes |
|--------------|--------|-------|
| TC-001 | [ ] PASS [ ] FAIL [ ] BLOCKED | |
| TC-002 | [ ] PASS [ ] FAIL [ ] BLOCKED | |
| TC-003 | [ ] PASS [ ] FAIL [ ] BLOCKED | |
| ... | ... | ... |

---

## TC-051: Reload State Persistence - Unsaved Filters Clear

**⚠️ NOT APPLICABLE - Feature Not Implemented**  
**Reason:** No autosave or draft recovery functionality implemented. Page reload clears all unsaved state.

**Priority:** High  
**Category:** Functional - State Management

### Preconditions
- Application is loaded
- Unsaved conditions exist (not saved to backend)

### Test Steps
1. Create 3 complete conditions with values
2. Enter filter name: "Unsaved Filter"
3. Do NOT click Save button
4. Refresh the browser page (F5 or Ctrl+R)
5. Observe the application state after reload

### Expected Results
- ✅ Page reloads successfully
- ✅ Unsaved conditions are cleared
- ✅ Filter name is cleared
- ✅ Application returns to default/initial state
- ✅ No error messages appear
- ✅ Application is ready for new filter creation

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-052: Reload State Persistence - Saved Filters Reload

**⚠️ NOT APPLICABLE - Feature Not Implemented**  
**Reason:** No backend persistence implemented. Save only logs to console, no actual storage/retrieval.

**Priority:** High  
**Category:** Functional - State Management

### Preconditions
- Application is loaded
- Backend/storage system is available (if applicable)
- Filter has been saved previously

### Test Steps
1. Create and save a filter: "Test Saved Filter"
   - Create 2 complete conditions
   - Enter filter name: "Test Saved Filter"
   - Click Save button
   - Verify save success
2. Refresh the browser page (F5 or Ctrl+R)
3. Observe if saved filter is reloaded
4. Check if conditions are restored
5. Check if filter name is restored

### Expected Results
- ✅ Page reloads successfully
- ✅ If filter persistence is implemented:
  - Saved filter is reloaded from storage
  - Conditions are restored with correct values
  - Filter name is restored
  - Groups are restored (if applicable)
- ✅ If no persistence: Application returns to default state
- ✅ No error messages appear

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [x] NOT APPLICABLE - Feature not implemented (no backend API calls)

### Screenshots
_Attach if failed_

---

## TC-053: Network Error Handling - Failed Save Operation

**⚠️ NOT APPLICABLE - Feature Not Implemented**  
**Reason:** Save operation only uses `console.log`, no actual API calls to handle network errors.

**Priority:** High  
**Category:** Functional - Error Handling

### Preconditions
- Application is loaded
- Network can be simulated (use browser DevTools Network tab)
- At least one complete condition exists
- Filter name is entered

### Test Steps
1. Open browser DevTools (F12)
2. Go to Network tab
3. Set network throttling to "Offline" or block the save API endpoint
4. Complete a condition and enter filter name
5. Click Save button
6. Observe error handling
7. Restore network connection
8. Click Save button again

### Expected Results
- ✅ When network fails:
  - Error toast/notification appears
  - Error message is clear: "Failed to save filter. Please check your connection and try again."
  - Error notification is red/destructive color
  - Error auto-dismisses after appropriate time (5-10 seconds)
  - Filter data is NOT lost (conditions remain)
- ✅ When network restored:
  - Retry option is available (if implemented)
  - Save can be attempted again
  - Save succeeds after retry

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [x] NOT APPLICABLE - Feature not implemented (no backend API calls)

### Screenshots
_Attach if failed_

### Notes
**NOT APPLICABLE:** Save/Run operations only use `console.log`, no actual network calls are made, so network error handling cannot be tested.

---

## TC-054: Network Error Handling - Failed Run Operation

**⚠️ NOT APPLICABLE - Feature Not Implemented**  
**Reason:** Run operation only uses `console.log`, no actual API calls to handle network errors.

**Priority:** High  
**Category:** Functional - Error Handling

### Preconditions
- Application is loaded
- Network can be simulated
- At least one complete condition exists
- Filter name is entered

### Test Steps
1. Open browser DevTools (F12)
2. Go to Network tab
3. Set network throttling to "Offline" or block the run API endpoint
4. Complete a condition and enter filter name
5. Click Run button
6. Observe error handling
7. Restore network connection
8. Click Run button again

### Expected Results
- ✅ When network fails:
  - Error toast/notification appears
  - Error message: "Failed to run filter. Please check your connection and try again."
  - Error notification is red/destructive color
  - Error auto-dismisses after appropriate time
  - Filter data is NOT lost
- ✅ When network restored:
  - Retry option is available (if implemented)
  - Run can be attempted again
  - Run succeeds after retry

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [x] NOT APPLICABLE - Feature not implemented (no backend API calls)

### Screenshots
_Attach if failed_

---

## TC-055: Undo Delete - Revert Accidental Deletion

**⚠️ NOT APPLICABLE - Feature Not Implemented**  
**Reason:** No undo/redo functionality implemented in the codebase.

**Priority:** Medium  
**Category:** Functional - Undo Functionality

### Preconditions
- Application is loaded
- At least 3 complete condition rows exist

### Test Steps
1. Select 2 condition rows using checkboxes
2. Note the condition values (object, column, operator, value)
3. Click Delete button
4. Observe conditions are removed
5. Look for Undo option (notification or button)
6. Click Undo (if available)
7. Verify conditions are restored

### Expected Results
- ✅ When conditions are deleted:
  - Delete notification appears with Undo option (if implemented)
  - Or: Undo button appears in Action Bar temporarily
- ✅ When Undo is clicked:
  - Deleted conditions are restored
  - Conditions have same values as before deletion
  - Conditions are restored to same positions
  - Condition count returns to original count
- ✅ If Undo not implemented:
  - Document as feature not available
  - Note: Deletion is permanent

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [x] NOT APPLICABLE - Feature not implemented (no undo/redo functionality)

### Screenshots
_Attach if failed_

### Notes
**NOT APPLICABLE:** Undo/Redo functionality is not implemented. Deletion is permanent.

---

## TC-056: Nested Group SQL Validation - Deep Nesting

**Priority:** High  
**Category:** Functional - SQL Generation Validation

### Preconditions
- Application is loaded
- At least 6 complete condition rows exist

### Test Steps
1. Create nested groups:
   - Group 1: Conditions 1-3 (outer group)
   - Group 2: Conditions 2-3 (nested inside Group 1)
   - Group 3: Conditions 4-6 (separate group)
2. Open Filter Preview popover
3. Copy the generated SQL query
4. Verify SQL syntax structure
5. Compare with expected SQL format

### Expected Results
- ✅ SQL query is generated correctly
- ✅ Parentheses are properly nested: `((condition1 AND condition2 AND condition3) AND condition4 AND condition5 AND condition6)`
- ✅ Opening and closing parentheses match
- ✅ Parentheses are balanced
- ✅ SQL syntax is valid (can be parsed)
- ✅ Group colors match in preview
- ✅ SQL format: `("Object"."Column" Operator 'value' AND ...) AND ...`

### Expected SQL Example:
```sql
(("Users"."Email" = 'test@example.com' AND "Tickets"."Status" In ('New', 'Open')) AND "Products"."Price" >= 100) AND "Orders"."Total Amount" > 500 AND "Customers"."Phone" Is Not Null
```

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach SQL preview screenshot_

### SQL Generated:
```
[Paste generated SQL here]
```

---

## TC-057: Nested Group SQL Validation - Maximum Depth

**Priority:** Medium  
**Category:** Functional - SQL Generation Validation

### Preconditions
- Application is loaded
- At least 12 complete condition rows exist

### Test Steps
1. Create nested groups up to maximum depth (10 levels)
2. Open Filter Preview popover
3. Copy the generated SQL query
4. Verify SQL syntax structure
5. Count parentheses depth
6. Verify SQL is still valid

### Expected Results
- ✅ Maximum 10 levels of nesting allowed
- ✅ SQL query is generated correctly even at max depth
- ✅ All parentheses are balanced
- ✅ SQL syntax is valid
- ✅ No performance degradation observed
- ✅ SQL query length is within limits

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach SQL preview screenshot_

### SQL Generated:
```
[Paste generated SQL here]
```

---

## TC-058: Invalid Input Combination - BETWEEN with String Column

**Priority:** High  
**Category:** Functional - Validation

### Preconditions
- Application is loaded
- At least one condition row exists

### Test Steps
1. Select Object: "Users"
2. Select Column: "Email" (text field)
3. Click Operator dropdown
4. Observe available operators
5. Try to select "between" operator (if available)
6. If available, select it and observe Value input
7. Observe error message or validation

### Expected Results
- ✅ "between" operator is NOT available for text fields
- ✅ Operator dropdown only shows valid operators for text:
  - =, contains, does not contain, starts with, ends with, is null
- ✅ If "between" somehow selected:
  - Error message appears: "BETWEEN operator is not valid for text fields"
  - Value input shows appropriate error
  - SQL generation is prevented

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-059: Invalid Input Combination - Number Operators with Date Column

**Priority:** High  
**Category:** Functional - Validation

### Preconditions
- Application is loaded
- At least one condition row exists

### Test Steps
1. Select Object: "Tickets"
2. Select Column: "Creation Date" (date field)
3. Click Operator dropdown
4. Observe available operators
5. Verify number operators (>, <, >=, <=) are NOT available
6. Verify only date operators are available

### Expected Results
- ✅ Number operators (>, <, >=, <=) are NOT available for date fields
- ✅ Only date operators are available:
  - on, on or before, on or after, between, not between, in, not in, is null
- ✅ Operator dropdown filters correctly based on field type

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-060: Invalid Input Combination - Text Operators with Number Column

**Priority:** High  
**Category:** Functional - Validation

### Preconditions
- Application is loaded
- At least one condition row exists

### Test Steps
1. Select Object: "Products"
2. Select Column: "Price" (number field)
3. Click Operator dropdown
4. Observe available operators
5. Verify text operators (contains, starts with, ends with) are NOT available
6. Verify only number operators are available

### Expected Results
- ✅ Text operators (contains, starts with, ends with) are NOT available for number fields
- ✅ Only number operators are available:
  - =, <>, >, >=, <, <=, is null
- ✅ Operator dropdown filters correctly based on field type

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-061: Archive Toggle Behavior - State Persistence

**Priority:** Medium  
**Category:** Functional - Archive Data

### Preconditions
- Application is loaded
- Archive toggle button is visible

### Test Steps
1. Observe initial state of Archive toggle (should be OFF/unchecked)
2. Click Archive toggle to enable it
3. Observe button state changes to ON (blue background)
4. Refresh the browser page (F5)
5. Observe Archive toggle state after reload
6. Create a filter and save it
7. Refresh the page again
8. Observe Archive toggle state

### Expected Results
- ✅ Archive toggle can be enabled/disabled
- ✅ Visual state changes correctly (blue when ON, light blue when OFF)
- ✅ After page reload:
  - If state persistence is implemented: Archive toggle state is restored
  - If no persistence: Archive toggle resets to default (OFF)
- ✅ Archive toggle state persists across filter save/reload (if implemented)
- ✅ State is consistent and reliable

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

## TC-062: Archive Toggle Behavior - Filter Visibility Change

**Priority:** High  
**Category:** Functional - Archive Data

### Preconditions
- Application is loaded
- Archive toggle functionality is implemented
- Test data includes archived and non-archived records

### Test Steps
1. Disable Archive toggle (ensure it's OFF)
2. Create a filter with conditions
3. Observe which records/filters are visible
4. Enable Archive toggle (turn it ON)
5. Observe which records/filters are visible
6. Compare visibility changes
7. Disable Archive toggle again
8. Observe visibility returns to previous state

### Expected Results
- ✅ When Archive toggle is OFF:
  - Only non-archived records/filters are visible
  - Archived records are excluded
- ✅ When Archive toggle is ON:
  - Both archived and non-archived records are visible
  - Archive indicator is shown (if applicable)
- ✅ Toggle state change is immediate
- ✅ Visibility changes are clear and obvious
- ✅ SQL query includes/excludes archive data based on toggle state

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

### Notes
_If archive functionality is not fully implemented, document current behavior_

---

## TC-063: End-to-End Flow - Complete User Journey

**Priority:** Critical  
**Category:** Functional - End-to-End

### Preconditions
- Application is loaded
- All features are available
- Test data is prepared

### Test Steps
**Step 1: Create Conditions**
1. Click Add button to add first condition
2. Select Object: "Users"
3. Select Column: "Email"
4. Select Operator: "contains"
5. Enter Value: "test@example.com"
6. Click Add button to add second condition
7. Select Object: "Tickets"
8. Select Column: "Status"
9. Select Operator: "in"
10. Select Values: ["New", "Open", "In Progress"]
11. Click Add button to add third condition
12. Select Object: "Products"
13. Select Column: "Price"
14. Select Operator: ">="
15. Enter Value: "100"

**Step 2: Group Conditions**
16. Select conditions 1 and 2 using checkboxes
17. Click Group button (or press Ctrl+G)
18. Observe parentheses appear around conditions 1-2
19. Select condition 3
20. Verify it's not grouped

**Step 3: Preview SQL**
21. Click Filter Preview button
22. Observe SQL query in popover
23. Verify SQL syntax is correct
24. Verify parentheses match visual grouping
25. Close popover

**Step 4: Save Filter**
26. Enter Filter Name: "High Priority Customer Tickets"
27. Click Save button
28. Verify save success (no errors)
29. Observe any success notification

**Step 5: Run Filter**
30. Click Run button
31. Verify run execution (if callback/API available)
32. Observe any execution results or notifications

**Step 6: Archive Toggle**
33. Click Archive toggle to enable it
34. Observe state change
35. Click Run button again
36. Observe if results include archived data

**Step 7: Verify Persistence**
37. Refresh the browser page
38. Verify saved filter is reloaded (if persistence implemented)
39. Verify conditions are restored
40. Verify filter name is restored
41. Verify groups are restored

### Expected Results
- ✅ All steps execute successfully without errors
- ✅ Conditions are created correctly
- ✅ Groups are created and displayed properly
- ✅ SQL preview shows correct query
- ✅ Filter saves successfully
- ✅ Filter runs successfully
- ✅ Archive toggle works correctly
- ✅ State persists after reload (if implemented)
- ✅ Complete flow is smooth and intuitive
- ✅ No data loss occurs during the process

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach screenshots of each major step_

### Notes
_This is a comprehensive test covering the entire user journey. Document any issues encountered at any step._

---

## TC-064: End-to-End Flow - Complex Nested Groups

**Priority:** High  
**Category:** Functional - End-to-End

### Preconditions
- Application is loaded
- Advanced grouping features are available

### Test Steps
1. Create 5 conditions:
   - Condition 1: Users.Email contains "admin"
   - Condition 2: Tickets.Status in ["New", "Open"]
   - Condition 3: Products.Price >= 100
   - Condition 4: Orders.Total Amount > 500
   - Condition 5: Customers.Phone is null
2. Create Group 1: Conditions 1-2
3. Create Group 2: Conditions 2-3 (nested)
4. Create Group 3: Conditions 4-5
5. Change grouping operators:
   - Condition 1: AND → OR
   - Condition 3: AND → OR
6. Open Filter Preview
7. Verify SQL syntax
8. Save filter
9. Run filter

### Expected Results
- ✅ All conditions created successfully
- ✅ Nested groups created correctly
- ✅ Grouping operators changed successfully
- ✅ SQL query shows proper nesting and operators
- ✅ SQL syntax is valid: `((condition1 OR condition2) OR condition3) AND (condition4 OR condition5)`
- ✅ Filter saves and runs successfully

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach SQL preview screenshot_

### SQL Generated:
```
[Paste generated SQL here]
```

---

## TC-065: End-to-End Flow - Copy/Paste Workflow

**Priority:** Medium  
**Category:** Functional - End-to-End

### Preconditions
- Application is loaded

### Test Steps
1. Create 3 conditions:
   - Condition 1: Users.Email contains "test"
   - Condition 2: Tickets.Status in ["New"]
   - Condition 3: Products.Price >= 50
2. Select conditions 1 and 2
3. Copy conditions (Ctrl+C or Copy button)
4. Paste conditions (click paste row)
5. Verify pasted conditions
6. Modify pasted conditions slightly
7. Create groups with original and pasted conditions
8. Save filter
9. Run filter

### Expected Results
- ✅ Conditions copied successfully
- ✅ Conditions pasted successfully
- ✅ Pasted conditions have correct values
- ✅ Pasted conditions can be modified
- ✅ Groups can be created with original and pasted conditions
- ✅ Filter saves and runs successfully
- ✅ SQL query includes all conditions correctly

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach if failed_

---

---

## TC-066: High-load UI Responsiveness

**Priority:** High  
**Category:** Performance - Stress Testing

### Preconditions
- Application is loaded
- Browser DevTools Performance tab available
- System resources monitoring available (optional)

### Test Steps
1. Open browser DevTools (F12)
2. Go to Performance tab
3. Start performance recording
4. Create 100+ conditions rapidly:
   - Use Add button repeatedly or Ctrl+A shortcut
   - For each condition, quickly fill:
     - Object: "Users"
     - Column: "Email"
     - Operator: "contains"
     - Value: "test@example.com"
5. During condition creation, type in value fields and measure input typing lag
6. Stop performance recording after all conditions are created
7. Observe UI responsiveness during creation
8. Measure SQL generation time (check console or network)
9. Open Filter Preview and measure render time
10. Scroll through conditions table
11. Observe browser memory usage (Task Manager or DevTools)

### Expected Results
- ✅ All 100+ conditions can be created successfully
- ✅ UI remains responsive during creation (no freezing)
- ✅ **Input typing lag is minimal (< 100ms delay)**
- ✅ **SQL generation completes in < 1 second (even with 100+ conditions)**
- ✅ **Filter Preview opens in < 500ms (ideal target)**
- ✅ Scrolling through table is smooth (60fps)
- ✅ No visible UI jank or lag
- ✅ Memory usage remains stable (no significant leaks)
- ✅ Browser console shows no performance warnings
- ✅ Application remains usable throughout test

### Performance Metrics to Record:
- **Condition Creation Time:** _____ seconds
- **Input Typing Lag:** _____ milliseconds (average)
- **SQL Generation Time:** _____ milliseconds
- **Filter Preview Render Time:** _____ milliseconds (target: < 500ms)
- **Memory Usage Before:** _____ MB
- **Memory Usage After:** _____ MB
- **FPS During Scrolling:** _____ fps

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach performance profiling screenshots_

### Notes
_Measure input lag by typing in value fields during high-load conditions. SQL preview time should ideally be under 500ms even with 100+ conditions._

---

## TC-067: Concurrency / Save Conflict

**⚠️ NOT APPLICABLE - Feature Not Implemented**  
**Reason:** No backend storage/persistence implemented. Save only logs to console, so concurrent saves cannot conflict.

**Priority:** High  
**Category:** Functional - Concurrency

### Preconditions
- Application is loaded
- Browser supports multiple tabs
- Filter persistence/storage is implemented

### Test Steps
1. Open application in Tab 1
2. Create and save a filter: "Shared Filter"
   - Create 2 conditions
   - Enter filter name: "Shared Filter"
   - Click Save
   - Verify save success
3. Open same application in Tab 2 (new tab, same URL)
4. Load the same "Shared Filter" in Tab 2
5. In Tab 1, modify the filter (add a condition)
6. Save the modified filter in Tab 1
7. In Tab 2, modify the filter differently (delete a condition or change values)
8. Immediately try to save the filter in Tab 2
9. Observe behavior:
   - Does Tab 2 save succeed?
   - Is there a conflict warning?
   - Which version is preserved?
10. Refresh both tabs
11. Observe which version is shown in each tab

### Expected Results
- ✅ Both tabs can access the same saved filter
- ✅ When concurrent saves occur:
   - **If conflict detection implemented:**
     - Warning appears: "Filter was modified by another user/session. Overwrite changes?"
     - Options provided:
       - Reload latest version
       - Save anyway (overwrite)
       - Save as new filter
   - **If last save wins:**
     - No warning shown
     - Last save overwrites previous version
     - Latest version is shown after refresh
- ✅ **Confirm: Last save wins OR conflict warning is shown**
- ✅ No data corruption occurs
- ✅ User's work is not silently lost (if conflict warning exists)
- ✅ No conflicts or errors during concurrent edits

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [x] NOT APPLICABLE - Feature not implemented (no backend storage)

### Screenshots
_Attach screenshots of both tabs and conflict warning (if shown)_

### Notes
**NOT APPLICABLE:** No backend storage/persistence implemented. Save only logs to console, so concurrent saves cannot conflict.

---

## TC-069: Undo Group / Ungroup

**⚠️ NOT APPLICABLE - Feature Not Implemented**  
**Reason:** No undo/redo functionality implemented in the codebase.

**Priority:** Medium  
**Category:** Functional - Undo/Redo

### Preconditions
- Application is loaded
- At least 5 complete condition rows exist
- Undo functionality is implemented

### Test Steps
**Part 1: Create Nested Groups**
1. Select conditions 1 and 2
2. Create Group 1 (click Group button)
3. Observe parentheses appear around conditions 1-2
4. Select conditions 2 and 3
5. Create Group 2 (nested group)
6. Observe nested parentheses
7. Select conditions 4 and 5
8. Create Group 3 (separate group)
9. Verify all groups are created correctly
10. Note the original grouping structure

**Part 2: Undo Last Action (Ungroup)**
11. Select conditions 4 and 5 (from Group 3)
12. Click Ungroup button
13. Observe Group 3 is removed (parentheses disappear)
14. Execute Undo (Ctrl+Z or Undo button)
15. Observe Group 3 is restored
16. Verify parentheses reappear correctly

**Part 3: Undo Group Creation**
17. Execute Undo again (Ctrl+Z)
18. Observe Group 3 creation is undone
19. Verify conditions 4-5 return to ungrouped state
20. Execute Undo for Group 2 creation
21. Observe Group 2 is removed
22. Execute Undo for Group 1 creation
23. Observe Group 1 is removed
24. **Confirm restoration of original grouping** (all conditions ungrouped)

### Expected Results
- ✅ Nested groups can be created successfully
- ✅ **Undo option is available after group creation**
- ✅ **Undo option is available after ungroup operation**
- ✅ **When Undo is executed:**
  - Last action is undone (group creation or ungroup)
  - **Original grouping structure is restored**
  - Parentheses are added/removed correctly
  - Conditions return to correct grouped/ungrouped state
  - SQL query updates accordingly
- ✅ Multiple undos work correctly (undoing each action in reverse order)
- ✅ **Confirmation: Original grouping is restored after undo**
- ✅ If Undo not implemented:
  - Document as feature not available

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [x] NOT APPLICABLE - Feature not implemented (no undo/redo functionality)

### Screenshots
_Attach before/after undo screenshots showing grouping restoration_

### Notes
**NOT APPLICABLE:** Undo/Redo functionality is not implemented. Group/ungroup operations are permanent.

## TC-070: Touch Dropdowns

**Priority:** High  
**Category:** UI/UX - Touch Interface  
**Device Focus:** Tablet

### Preconditions
- Application is loaded on tablet device OR browser DevTools touch emulation enabled
- Touch gestures enabled in browser settings

### Test Steps
**Part 1: Dropdowns - Tap and Long-Press**
1. Tap on Object dropdown (first column)
2. Verify dropdown opens on single tap (not requiring double-tap)
3. Tap on an option in the dropdown
4. Verify option is selected and dropdown closes correctly
5. Test Column dropdown with tap
6. Test Operator dropdown with tap
7. Test Value dropdown (multi-select) with tap
8. Long-press (hold for 1-2 seconds) on Object dropdown
9. Verify dropdown responds correctly to long-press:
   - Dropdown opens OR tooltip appears OR context menu appears
   - No accidental double-triggers
10. Test Column dropdown with long-press
11. Test Operator dropdown with long-press
12. Test Value dropdown (multi-select) with long-press

**Part 2: Popovers - Tap and Long-Press**
13. Tap on ellipsis button (three dots) for multi-select dropdown
14. Verify popover opens on tap
15. Tap on checkboxes in popover
16. Verify selections work correctly
17. Tap on close button in popover
18. Verify popover closes
19. Long-press on ellipsis button
20. Verify popover responds correctly to long-press (opens, shows tooltip, or context menu)
21. Open Filter Preview popover
22. Verify popover opens on tap
23. Long-press on Filter Preview button
24. Verify popover responds correctly to long-press

**Part 3: Response Verification**
25. Verify all dropdowns respond correctly to tap
26. Verify all dropdowns respond correctly to long-press (if applicable)
27. Verify all popovers respond correctly to tap
28. Verify all popovers respond correctly to long-press (if applicable)
29. Verify no accidental double-triggers occur
30. Verify tap targets are adequately sized (minimum 44px × 44px)
31. Verify responses are immediate (no delay > 200ms)

### Expected Results
- ✅ **Dropdowns respond correctly to tap** (open immediately on single tap, select option correctly)
- ✅ **Dropdowns respond correctly to long-press** (if implemented, shows tooltip/context menu without conflict)
- ✅ **Popovers respond correctly to tap** (open immediately on single tap, close properly)
- ✅ **Popovers respond correctly to long-press** (if implemented, shows tooltip or opens)
- ✅ **No accidental double-triggers** occur (tap and long-press don't conflict)
- ✅ **Tap targets are adequately sized** (minimum 44px × 44px for touch)
- ✅ **Responses are immediate** (no delay > 200ms)
- ✅ **All dropdowns and popovers respond correctly** to both tap and long-press

### Touch Device Types to Test:
- **iPad (iOS)**
- **Android Tablet**
- **Touch-enabled laptop** (if available)

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach screenshots showing tap and long-press behavior for dropdowns and tooltips_

### Notes
_**Device Focus: Tablet** - Verify tap and long-press work for dropdowns and popovers. Test on actual tablet devices for accurate touch behavior. Document any cases where dropdowns or popovers don't respond correctly to tap or long-press. Verify all interactive elements have adequate tap targets and respond immediately._

---

## TC-071: Virtual Keyboard Overlay

**Priority:** High  
**Category:** UI/UX - Mobile Accessibility  
**Device Focus:** Tablet

### Preconditions
- Application is loaded on tablet device OR browser DevTools device emulation
- Virtual keyboard can be triggered (touch device or mobile browser)

### Test Steps
**Part 1: Filter Name Input Field**
1. Scroll to FooterSection (bottom of page)
2. Tap on filter name input field
3. Verify virtual keyboard appears
4. Verify:
   - Filter name input field remains visible above keyboard
   - Input field is not covered by keyboard
   - Viewport scrolls/adjusts to show input field

**Part 2: Footer Buttons Visibility (Critical)**
5. Tap on filter name input field (trigger keyboard)
6. **Verify Save and Run buttons:**
   - Remain visible above keyboard (NOT obscured)
   - OR are accessible via scrolling (if viewport adjustment needed)
   - Are NOT covered by keyboard
   - Can be clearly seen and accessed
7. Take screenshot showing footer buttons above keyboard
8. Verify buttons are tappable when keyboard is open
9. Tap Save button (with keyboard open)
10. Verify form submission works
11. Tap Run button (with keyboard open)
12. Verify query execution works

**Part 3: Condition Value Input Fields**
13. Scroll to middle of conditions table
14. Tap on value input field in a condition row
15. Verify virtual keyboard appears
16. Verify:
   - Value input field remains visible above keyboard
   - Input field is not covered by keyboard
   - Viewport scrolls/adjusts to show input field

**Part 4: Bottom Row Value Fields**
17. Create 10-15 conditions (scrollable table)
18. Scroll to bottom of conditions table
19. Tap on value input field in bottom row
20. Verify:
   - Value input field remains visible above keyboard
   - Keyboard doesn't cover the input field
   - Viewport adjusts to show input field
   - Table doesn't jump unexpectedly

### Expected Results
- ✅ **Virtual keyboard does NOT cover footer buttons** (Save/Run remain visible and accessible)
- ✅ **Footer buttons are NOT obscured** by keyboard overlay (critical requirement)
- ✅ **Filter name input field remains visible** when keyboard appears (not covered)
- ✅ **Condition value input fields remain visible** when keyboard appears
- ✅ **Bottom row inputs remain visible** (viewport adjusts for keyboard)
- ✅ **Viewport adjusts automatically** when keyboard appears
- ✅ **Buttons remain tappable** when keyboard is open
- ✅ **No layout jumps or shifts** when keyboard appears/disappears

### Devices to Test:
- **iPad (iOS)** - Native keyboard
- **Android Tablet** - Native keyboard
- **Mobile browser** (Chrome, Safari) - Virtual keyboard

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach screenshots showing keyboard overlay behavior, especially footer buttons remaining accessible_

### Notes
_**Device Focus: Tablet** - **CRITICAL: Ensure onscreen keyboard doesn't obstruct Save/Run buttons.** Footer buttons (Save/Run) must remain visible and accessible when virtual keyboard appears. Test on actual tablet devices for accurate keyboard behavior. Document any cases where Save/Run buttons are obstructed by the keyboard._

---

## TC-072: Orientation Handling

**Priority:** Medium  
**Category:** UI/UX - Responsive Design  
**Device Focus:** Tablet

### Preconditions
- Application is loaded on tablet device OR browser DevTools device emulation
- Tablet supports orientation change (OR browser can simulate orientation)
- Multiple conditions and groups exist

### Test Steps
**Part 1: Portrait to Landscape Transition**
1. Set tablet to portrait orientation (or browser viewport: 768px × 1024px)
2. Create 5-10 conditions
3. Create 2-3 groups
4. Note layout appearance in portrait
5. Rotate tablet to landscape (or change viewport: 1024px × 768px)
6. Observe layout changes:
   - Does table resize correctly?
   - Do columns adjust width?
   - Do buttons wrap differently?
   - Is content still accessible?
7. Verify layout reflows properly
8. Verify no content is cut off or hidden

**Part 2: Landscape to Portrait Transition**
9. Set tablet to landscape orientation (1024px × 768px)
10. Create 5-10 conditions
11. Note layout appearance in landscape
12. Rotate tablet to portrait (768px × 1024px)
13. Observe layout changes:
   - Does table adapt to narrower width?
   - Do columns resize appropriately?
   - Are buttons rearranged?
   - Is horizontal scrolling needed?
14. Verify layout reflows gracefully
15. Verify no overlapping elements

**Part 3: Multiple Orientation Switches**
16. Start in portrait orientation
17. Switch to landscape
18. Switch back to portrait
19. Switch to landscape again
20. Verify layout consistency at each switch
21. Verify no layout bugs or glitches
22. Verify state is preserved (conditions, groups, filter name)

**Part 4: Input Fields During Rotation**
23. Set to portrait orientation
24. Tap on filter name input field
25. Rotate to landscape while input is focused
26. Verify:
   - Input field remains visible
   - Layout adjusts correctly
   - No content loss

### Expected Results
- ✅ **UI reflows cleanly** when device rotates (portrait ↔ landscape)
- ✅ **No truncation** occurs (all content remains visible and accessible)
- ✅ **Table resizes correctly** (columns adjust to new width)
- ✅ **Buttons wrap/rearrange** appropriately for new orientation
- ✅ **No content is cut off** or hidden after rotation
- ✅ **All interactive elements remain accessible** after rotation
- ✅ **State is preserved** (conditions, groups, filter name) during rotation
- ✅ **No layout bugs or glitches** when switching orientations
- ✅ **Multiple orientation switches** work correctly without issues

### Orientations to Test:
- **Portrait:** 768px × 1024px (iPad portrait)
- **Landscape:** 1024px × 768px (iPad landscape)

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach screenshots showing layout in portrait and landscape orientations, and during transition_

### Notes
_**Device Focus: Tablet** - Rotate device (portrait ↔ landscape); layout reflows correctly. Test on actual tablet devices for accurate orientation behavior. Verify that all UI elements adapt properly to orientation changes without any content being cut off or truncated. Ensure smooth transitions between portrait and landscape modes._

---

## TC-073: Touch Scrolling

**Priority:** Medium  
**Category:** UI/UX - Touch Interface  
**Device Focus:** Tablet

### Preconditions
- Application is loaded on tablet/touch device OR browser DevTools touch emulation enabled
- Multiple conditions and nested groups created

### Test Steps
**Part 1: Vertical Scrolling - Condition List**
1. Create 20-30 conditions
2. Verify vertical scrolling works:
   - Swipe up/down on conditions table
   - Smooth scrolling animation
   - No jank or stuttering
3. Scroll to top of list
4. Scroll to bottom of list
5. Verify all conditions are accessible via scrolling

**Part 2: Scroll/Drag in Nested Groups Using Touch**
6. Create nested groups (3-4 levels deep)
7. Create 10-15 conditions within nested groups
8. **Use touch to scroll/drag** vertically through nested groups:
   - Swipe up/down on conditions table
   - Drag finger to scroll smoothly
   - Verify smooth drag/scroll works in grouped conditions
9. Verify during touch scrolling:
   - Parentheses/group indicators remain visible
   - Group boundaries are clear while scrolling
   - Scrolling doesn't break group structure visualization
   - Nested group structure remains intact
10. Scroll horizontally using touch drag (if needed)
11. Verify nested group structure remains intact during all scrolling

**Part 3: Gesture Conflicts Prevention**
12. Perform drag gesture on nested groups:
   - Start drag at top of nested group
   - Drag finger down slowly
   - Verify no gesture conflicts occur
   - Verify scrolling works smoothly
13. Perform rapid drag gesture:
   - Quick swipe through nested groups
   - Verify no gesture conflicts occur
   - Verify smooth scrolling without conflicts
14. Test simultaneous gestures:
   - Try scrolling while pinching (if applicable)
   - Verify no gesture conflicts occur
15. Verify nested groups scroll smoothly without gesture conflicts

**Part 4: Scroll Performance**
16. Create 100 conditions with nested groups
17. Perform rapid vertical scrolling (fast swipe)
18. Observe frame rate (should maintain 60fps)
19. Check for scroll lag or delay
20. Verify smooth scrolling experience without gesture conflicts

**Part 5: Momentum Scrolling**
21. Perform quick swipe gesture (momentum scrolling)
22. Verify scrolling decelerates smoothly
23. Verify scroll stops at correct position
24. Verify nested groups remain visible during momentum scroll
25. Verify no gesture conflicts during momentum scroll

### Expected Results
- ✅ **Nested groups scroll smoothly** (touch scroll navigates grouped conditions correctly)
- ✅ **No gesture conflicts** occur (scrolling doesn't interfere with other gestures)
- ✅ **Touch scroll/drag works smoothly** in nested groups (swipe up/down navigates condition list)
- ✅ **Smooth drag/scroll works** in grouped conditions using touch
- ✅ **Nested groups remain visible** during touch scrolling (group indicators don't disappear)
- ✅ **Touch drag gesture works** (finger drag scrolls smoothly, no lag)
- ✅ **Momentum scrolling works** (smooth deceleration after swipe)
- ✅ **Scroll performance is smooth** (60fps, no lag or gesture conflicts)
- ✅ **Group boundaries are clear** while scrolling with touch
- ✅ **All content accessible** via touch scrolling (no hidden elements)

### Touch Device Types to Test:
- **iPad (iOS)**
- **Android Tablet**
- **Touch-enabled laptop** (if available)

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach screenshots showing scrolling behavior, especially with nested groups_

### Notes
_**Device Focus: Tablet** - Nested groups scroll smoothly without gesture conflicts. Verify touch gestures (swipe, drag) work correctly for scrolling through nested grouped conditions. Ensure smooth scrolling without gesture conflicts, ghosting, visual artifacts, or lag. Test on actual tablet devices for accurate touch scrolling behavior._

---

## TC-074: Tablet Performance

**Priority:** Medium  
**Category:** Performance - Mobile Hardware  
**Device Focus:** Tablet

### Preconditions
- Application is loaded on average tablet device (e.g., iPad Air, Samsung Galaxy Tab A8)
- Browser DevTools Performance tab available
- Multiple conditions can be created (50+ for performance validation)

### Test Steps
**Part 1: Typing Lag Measurement**
1. Open browser DevTools Performance tab
2. Start performance recording
3. Create 50+ conditions (for realistic performance testing)
4. **Measure typing lag:**
   - Tap on value input field in a condition row
   - Type text rapidly (e.g., "test@example.com")
   - Measure time between keystroke and character appearing on screen
   - Record average and maximum typing lag observed
5. Repeat typing test in different input fields:
   - Filter name input field
   - Multiple condition value fields (with 50+ conditions)
   - Date input fields (if applicable)
6. **Validate typing lag is < 300ms** (target: < 300ms on average tablet hardware)

**Part 2: SQL Preview Render Latency Measurement**
7. **Create 50+ conditions** with various operators:
   - Create conditions with different objects, columns, operators
   - Mix text, number, date, and multi-select conditions
8. Create 2-3 nested groups within the 50+ conditions
9. **Measure SQL preview render latency:**
   - Click/tap Filter Preview button
   - Measure time from button click to preview content appearing
   - Record SQL preview render time
   - Repeat measurement 3-5 times and calculate average
10. **Validate SQL preview render is < 300ms** (target: < 300ms on average tablet hardware)
11. Test with different condition counts:
   - 20 conditions
   - 50+ conditions (primary focus)
   - 100 conditions (if possible)
12. Record SQL preview render latency for each condition count
13. **Validate lag/SQL render performance** under 50+ conditions on average tablet hardware

**Part 3: Performance Snapshot on Average Tablet Hardware**
14. **Focus on 50+ conditions scenario:**
   - Create 50+ conditions with nested groups
   - Measure typing lag in this scenario
   - Measure SQL preview render latency with 50+ conditions
15. Take performance snapshot:
   - CPU usage during typing (with 50+ conditions)
   - Memory usage (with 50+ conditions)
   - Frame rate during interactions
   - Network activity (if applicable)
16. Document tablet specifications:
   - Tablet model (average tablet hardware)
   - RAM
   - CPU/Processor
   - Browser version
17. Record all performance metrics

**Part 4: Performance Validation**
18. **Validate typing lag and SQL preview render** < 300ms on average tablet hardware:
   - Verify typing lag remains < 300ms even with 50+ conditions
   - Verify SQL preview render latency remains < 300ms with 50+ conditions
   - Verify application remains responsive
19. Compare performance metrics:
   - Typing lag vs target (< 300ms)
   - SQL preview render latency vs target (< 300ms)
   - Overall responsiveness with 50+ conditions
20. Document any performance issues
21. Verify application remains usable on average tablet hardware with 50+ conditions

### Expected Results
- ✅ **Typing lag is < 300ms** (target: < 300ms lag on average tablet hardware)
- ✅ **SQL preview render is < 300ms** (target: < 300ms render time on average tablet hardware)
- ✅ **Validate typing lag and SQL preview render** < 300ms on average tablet hardware
- ✅ **Typing is responsive** (characters appear immediately after keystroke, even with 50+ conditions)
- ✅ **SQL preview renders quickly** (preview appears within target time with 50+ conditions)
- ✅ **Performance is acceptable** on average tablet hardware with 50+ conditions
- ✅ **No UI freezing** during typing or SQL preview generation
- ✅ **Application remains usable** with acceptable performance metrics
- ✅ **Performance metrics are documented** for comparison

### Performance Metrics to Record:
- **Typing Lag (Average, 50+ conditions):** _____ milliseconds (Target: < 300ms)
- **Typing Lag (Maximum, 50+ conditions):** _____ milliseconds (Target: < 300ms)
- **SQL Preview Render Latency (20 conditions):** _____ milliseconds (Target: < 300ms)
- **SQL Preview Render Latency (50+ conditions):** _____ milliseconds (Target: < 300ms) **CRITICAL**
- **SQL Preview Render Latency (100 conditions, if tested):** _____ milliseconds (Target: < 300ms)
- **CPU Usage (50+ conditions):** _____ %
- **Memory Usage (50+ conditions):** _____ MB
- **Frame Rate:** _____ fps

### Tablet Specifications to Document:
- **Tablet Model:** _____
- **RAM:** _____ GB
- **CPU/Processor:** _____
- **Browser:** _____ (version: _____)
- **OS Version:** _____

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED (if feature not implemented)
- [ ] NOT TESTED

### Screenshots
_Attach screenshots showing undo → redo sequence and state restoration_

### Notes
_**Device Focus: Tablet** - Validate typing lag and SQL preview render < 300ms on average tablet hardware. Test on actual average tablet devices (e.g., iPad Air, Samsung Galaxy Tab A8) for accurate performance metrics. Focus on validating performance with 50+ conditions as this represents a realistic heavy usage scenario. Document tablet specifications and compare performance metrics against the < 300ms target. If performance exceeds target, document optimization recommendations._

---

## TC-075: Backend Callback Validation - Save Payload Structure

**⚠️ NOT APPLICABLE - Feature Not Implemented**  
**Reason:** Save operation only uses `console.log`, no actual backend callback or API integration.

**Priority:** High  
**Category:** Functional - Backend Integration

### Preconditions
- Application is loaded
- Backend/API is available or mockable
- Browser DevTools Network tab available
- onSave callback is implemented

### Test Steps
1. Open browser DevTools (F12)
2. Go to Network tab
3. Create and complete 2 conditions:
   - Condition 1: Users.Email contains "test@example.com"
   - Condition 2: Tickets.Status in ["New", "Open"]
4. Create a group with conditions 1-2
5. Enter filter name: "Test Filter"
6. Click Save button
7. Observe network request in DevTools
8. Inspect request payload
9. Verify payload structure

### Expected Results
- ✅ onSave callback is triggered
- ✅ Payload contains required keys:
  - `conditions`: Array of condition objects
  - `groups`: Array of group objects
  - `filterName`: String
  - `sql`: String (generated SQL)
- ✅ Each condition object contains:
  - `id`: String
  - `object`: String
  - `column`: String
  - `operator`: String
  - `value`: String/Array/Object
  - `grouping`: String ('AND' or 'OR')
  - `isSelected`: Boolean
- ✅ Each group object contains:
  - `id`: String
  - `start`: Number
  - `end`: Number
- ✅ No null or undefined values in required fields
- ✅ SQL is valid and non-empty
- ✅ Payload structure matches API contract

### Payload Structure to Verify:
```json
{
  "conditions": [
    {
      "id": "string",
      "object": "string",
      "column": "string",
      "operator": "string",
      "value": "string|array|object",
      "grouping": "AND|OR",
      "isSelected": false
    }
  ],
  "groups": [
    {
      "id": "string",
      "start": 0,
      "end": 1
    }
  ],
  "filterName": "string",
  "sql": "string"
}
```

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach network request payload screenshot_

---

## TC-076: Backend Callback Validation - Run Payload Structure

**⚠️ NOT APPLICABLE - Feature Not Implemented**  
**Reason:** Run operation only uses `console.log`, no actual backend callback or API integration.

**Priority:** High  
**Category:** Functional - Backend Integration

### Preconditions
- Application is loaded
- Backend/API is available or mockable
- Browser DevTools Network tab available
- onRun callback is implemented

### Test Steps
1. Open browser DevTools (F12)
2. Go to Network tab
3. Create and complete conditions
4. Enter filter name
5. Click Run button
6. Observe network request in DevTools
7. Inspect request payload
8. Verify payload structure

### Expected Results
- ✅ onRun callback is triggered
- ✅ Payload contains same structure as Save:
  - `conditions`: Array
  - `groups`: Array
  - `filterName`: String
  - `sql`: String
- ✅ SQL is valid and executable
- ✅ No missing required fields
- ✅ Payload structure matches API contract

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [x] NOT APPLICABLE - Feature not implemented (no backend API calls)

### Screenshots
_Attach network request payload screenshot_

---

## TC-077: Backend Callback Validation - Invalid Payload Handling

**⚠️ NOT APPLICABLE - Feature Not Implemented**  
**Reason:** No backend integration - Save/Run only use `console.log`, no actual API calls or payload validation.

**Priority:** High  
**Category:** Functional - Backend Integration

### Preconditions
- Application is loaded
- Backend/API is available
- Error handling is implemented

### Test Steps
1. Create conditions with edge cases:
   - Empty filter name (should be prevented)
   - Incomplete conditions (should be prevented)
   - Very long SQL (> 100,000 chars) - if possible
2. Attempt to save with invalid data
3. Observe error handling
4. Verify backend receives valid payload even if validation fails client-side

### Expected Results
- ✅ Client-side validation prevents invalid saves
- ✅ If invalid payload somehow reaches backend:
  - Backend returns appropriate error
  - Error message is displayed to user
  - No data corruption occurs
- ✅ Error messages are clear and actionable

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [x] NOT APPLICABLE - Feature not implemented (no backend API calls)

### Screenshots
_Attach error screenshots_

---

## TC-078: Filter List or History Retrieval - List Accuracy

**⚠️ NOT APPLICABLE - Feature Not Implemented**  
**Reason:** No filter list/history feature implemented. Save only logs to console.

**Priority:** High  
**Category:** Functional - Filter Management

### Preconditions
- Application is loaded
- Filter list/history feature is implemented
- Multiple filters have been saved

### Test Steps
1. Save 3 different filters:
   - Filter 1: "High Priority Tickets"
   - Filter 2: "Customer Emails"
   - Filter 3: "Product Inventory"
2. Access filter list/history (dropdown, sidebar, or separate page)
3. Verify all 3 saved filters appear in list
4. Verify filter names are correct
5. Verify filters are ordered correctly (newest first, alphabetical, etc.)
6. Verify no duplicate filters appear
7. Delete one filter
8. Verify list updates correctly

### Expected Results
- ✅ Filter list displays all saved filters
- ✅ Filter names match saved names
- ✅ Filters are ordered logically (newest/oldest/alphabetical)
- ✅ No duplicate entries
- ✅ List updates when filters are deleted
- ✅ List updates when new filters are saved
- ✅ List is accurate and current

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [x] NOT APPLICABLE - Feature not implemented (no filter list feature)

### Screenshots
_Attach filter list screenshot_

---

## TC-079: Filter List or History Retrieval - Selection and Restoration

**⚠️ NOT APPLICABLE - Feature Not Implemented**  
**Reason:** No filter list/history feature implemented. Save only logs to console.

**Priority:** High  
**Category:** Functional - Filter Management

### Preconditions
- Application is loaded
- Filter list/history feature is implemented
- At least one saved filter exists

### Test Steps
1. Save a filter: "Test Filter"
   - Create 3 conditions
   - Create 1 group
   - Enter filter name: "Test Filter"
   - Save filter
2. Clear current filter (or start new)
3. Open filter list/history
4. Select "Test Filter" from list
5. Observe filter restoration
6. Verify all conditions are restored
7. Verify groups are restored
8. Verify filter name is restored
9. Verify SQL is regenerated correctly

### Expected Results
- ✅ Filter can be selected from list
- ✅ When selected:
  - All conditions are restored with correct values
  - Groups are restored with correct parentheses
  - Filter name is populated
  - SQL query is regenerated correctly
  - UI state matches saved filter
- ✅ Filter can be edited after restoration
- ✅ Changes can be saved as new version or overwrite

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED (if feature not implemented)
- [ ] NOT TESTED

### Screenshots
_Attach before/after restoration screenshots_

---

## TC-068: Filter Version Update

**⚠️ NOT APPLICABLE - Feature Not Implemented**  
**Reason:** No filter versioning system or filter list/history feature implemented. Save only logs to console.

**Priority:** Medium  
**Category:** Functional - Filter Management

### Preconditions
- Application is loaded
- Filter list/history feature is implemented
- At least one saved filter exists

### Test Steps
1. Save a filter: "Version Test Filter"
   - Create 2 conditions:
     - Condition 1: Users.Email contains "test@example.com"
     - Condition 2: Tickets.Status in ["New"]
   - Enter filter name: "Version Test Filter"
   - Click Save
   - Note the initial version/state
2. Load the saved filter from list
3. **Edit the saved filter:**
   - Add 1 new condition: Products.Price >= 100
   - Modify existing condition value: Change "test@example.com" to "admin@example.com"
   - Create a group with conditions 1-2
4. **Save the filter again (same name: "Version Test Filter")**
5. Observe save behavior:
   - Check if version number increments (if versioning implemented)
   - Or: Verify filter is overwritten
   - Or: Check if prompt appears for confirmation
6. **Confirm version increment or overwrite:**
   - If versioning: Check version number increased (e.g., v1 → v2)
   - If overwrite: Verify original filter is replaced
7. Reload the filter from list
8. Verify modifications are saved correctly
9. Verify original state is either preserved (versioning) or replaced (overwrite)

### Expected Results
- ✅ Filter can be edited after loading
- ✅ **When resaving with same name:**
   - **If versioning implemented:**
     - Version number increments (v1 → v2, etc.)
     - Previous version is preserved
     - Version history shows all versions
   - **If overwrite implemented:**
     - Existing filter is updated
     - No duplicate created
     - Previous version is replaced
   - **If conflict prevention:**
     - Prompt appears: "Filter already exists. Overwrite or create new version?"
- ✅ **Confirm: Version increment OR overwrite behavior is clear**
- ✅ Saved modifications are persisted correctly
- ✅ Reloaded filter shows latest version/changes
- ✅ No duplicate filters with same name (unless versioning)

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [x] NOT APPLICABLE - Feature not implemented (no versioning system)

### Screenshots
_Attach before/after modification screenshots and version information (if available)_

### Notes
**NOT APPLICABLE:** No filter versioning system or filter list/history feature implemented. Save only logs to console.

---

## TC-080: Versioned Changes - Save as New Filter

**⚠️ NOT APPLICABLE - Feature Not Implemented**  
**Reason:** No filter list/history feature implemented. Save only logs to console, no filter management system.

**Priority:** Medium  
**Category:** Functional - Filter Management

### Preconditions
- Application is loaded
- Filter list/history feature is implemented
- At least one saved filter exists

### Test Steps
1. Load an existing saved filter
2. Modify the filter (add condition, change values)
3. Change filter name to new name: "Modified Filter"
4. Save the filter
5. Verify both filters exist:
   - Original filter remains unchanged
   - New filter is created with modifications
6. Verify filter list shows both filters

### Expected Results
- ✅ Filter can be saved with new name
- ✅ Original filter remains unchanged
- ✅ New filter is created with modifications
- ✅ Both filters appear in filter list
- ✅ No data loss or corruption
- ✅ Filter names are unique

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [x] NOT APPLICABLE - Feature not implemented (no filter management system)

### Screenshots
_Attach filter list showing both filters_

---

## TC-081: Versioned Changes - Version History (if implemented)

**⚠️ NOT APPLICABLE - Feature Not Implemented**  
**Reason:** No version history feature implemented. No filter management system exists.

**Priority:** Low  
**Category:** Functional - Filter Management

### Preconditions
- Application is loaded
- Version history feature is implemented
- Filter has been saved and modified multiple times

### Test Steps
1. Save a filter: "Version History Test"
2. Modify and resave the filter 3 times
3. Access version history for the filter
4. Verify all versions are listed
5. Select an older version
6. Verify older version is restored
7. Verify current version is preserved

### Expected Results
- ✅ Version history shows all saved versions
- ✅ Versions are ordered (newest first or oldest first)
- ✅ Version metadata is shown (date, time, author if available)
- ✅ Older versions can be restored
- ✅ Restoring older version doesn't delete newer versions
- ✅ If version history not implemented:
  - Document as feature not available

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED (if feature not implemented)
- [ ] NOT TESTED

### Screenshots
_Attach version history UI if available_

---

## TC-082: Responsive Layout - Tablet/Desktop Compatibility

**Priority:** High  
**Category:** UI/UX - Responsive Design

### Preconditions
- Application is loaded on tablet device (iPad, Android tablet) or browser DevTools device emulation
- Browser DevTools responsive design mode available
- Test on multiple screen sizes (768px, 1024px, 1280px)

### Test Steps
**Part 1: Horizontal Scrolling**
1. Set browser viewport to tablet size (768px width)
2. Create 5-10 conditions
3. Scroll horizontally through the conditions table
4. Observe if horizontal scrollbar appears
5. Check if table content is accessible via scrolling
6. Verify columns don't overlap or get cut off

**Part 2: Button Wrapping**
7. Set browser viewport to narrow width (768px)
8. Observe ActionBar buttons (Add, Copy, Group, Delete, etc.)
9. Check if buttons wrap to multiple rows when needed
10. Verify buttons remain clickable after wrapping
11. Check if button text/labels are readable
12. Verify button spacing is adequate

**Part 3: Table Resizing**
13. Resize browser window from desktop (1920px) to tablet (768px)
14. Observe conditions table behavior:
    - Does table resize proportionally?
    - Do columns adjust width?
    - Is minimum column width maintained?
    - Are table headers visible?
15. Switch between portrait and landscape orientations (if on tablet)
16. Verify table adapts to orientation changes

**Part 4: Footer Section**
17. Check FooterSection buttons at tablet width
18. Verify filter name input field width
19. Check if Save/Run buttons wrap if needed
20. Verify Filter Preview popover is responsive

### Expected Results
- ✅ **No unwanted horizontal scrolling** (table adapts to viewport width)
- ✅ **Buttons wrap gracefully** when viewport is narrow
- ✅ **Table resizes responsively** without breaking layout
- ✅ **Columns maintain minimum readable width** (no text truncation)
- ✅ **All interactive elements remain accessible** after resizing
- ✅ **Layout adapts to orientation changes** (portrait/landscape)
- ✅ **No content overflow** or overlapping elements
- ✅ **Table headers remain visible** when scrolling vertically
- ✅ **Footer section adapts** to narrow viewports
- ✅ **Filter Preview popover** remains usable on tablet

### Screen Sizes to Test:
- **Small Tablet:** 768px × 1024px (iPad portrait)
- **Large Tablet:** 1024px × 1366px (iPad landscape)
- **Desktop:** 1280px × 720px and above

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach screenshots showing layout at different screen sizes_

### Notes
_Test on actual tablet devices if possible, or use browser DevTools responsive design mode. Document any layout issues or horizontal scrolling problems._

---

## TC-083: Touch Gestures - Tap vs Click Interactions

**Priority:** High  
**Category:** UI/UX - Touch Interface

### Preconditions
- Application is loaded on tablet/touch device OR browser DevTools touch emulation enabled
- Touch gestures enabled in browser settings

### Test Steps
**Part 1: Dropdown Interactions**
1. Tap on Object dropdown (first column)
2. Verify dropdown opens on tap (not requiring long press)
3. Tap on an option in the dropdown
4. Verify option is selected and dropdown closes
5. Test Column dropdown with tap
6. Test Operator dropdown with tap
7. Verify no accidental selections occur

**Part 2: Date Picker Interactions**
8. Create a condition with date column (e.g., "Creation Date")
9. Select date operator (e.g., "equals", "between")
10. Tap on date input field
11. Verify date picker opens on tap
12. Tap on a date in the picker
13. Verify date is selected and picker closes
14. For "between" operator, tap on both date fields
15. Verify both date pickers work correctly

**Part 3: Toggle Interactions**
16. Tap on Archive toggle button (if available)
17. Verify toggle changes state on tap
18. Tap on grouping operator toggle (AND/OR)
19. Verify toggle switches between AND/OR
20. Tap on checkbox for condition selection
21. Verify checkbox toggles on tap (not requiring double-tap)

**Part 4: Button Interactions**
22. Tap on Add button
23. Verify new condition row is added
24. Tap on Copy button
25. Verify copy action is triggered
26. Tap on Group button
27. Verify group is created
28. Tap on Delete button
29. Verify deletion occurs
30. Verify buttons don't require multiple taps

**Part 5: Multi-select Dropdown**
31. Tap on ellipsis button (three dots) for multi-select dropdown
32. Verify popover opens on tap
33. Tap on checkboxes in popover
34. Verify selections work correctly
35. Tap on close button
36. Verify popover closes

### Expected Results
- ✅ **All dropdowns open on single tap** (not requiring double-tap or long press)
- ✅ **Date pickers are touch-friendly** (large tap targets, easy selection)
- ✅ **Toggles respond to single tap** (no double-tap required)
- ✅ **Buttons respond to single tap** (no accidental double-clicks)
- ✅ **Checkboxes toggle on single tap** (standard touch behavior)
- ✅ **No hover-dependent interactions** (all actions work on tap)
- ✅ **Tap targets are adequately sized** (minimum 44px × 44px for touch)
- ✅ **Multi-select dropdown works with touch** (tap to select, tap to close)
- ✅ **No gestures conflict** (swipe, pinch, scroll work as expected)
- ✅ **Touch feedback is visible** (visual indication on tap)

### Touch Device Types to Test:
- **iPad (iOS)**
- **Android Tablet**
- **Touch-enabled laptop** (if available)

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach screenshots of touch interactions, especially date picker and dropdown behavior_

### Notes
_Use browser DevTools touch emulation or test on actual tablet devices. Verify that tap interactions match expected click behavior._

---

## TC-084: Virtual Keyboard Behavior - Input Field Accessibility

**Priority:** High  
**Category:** UI/UX - Mobile Accessibility

### Preconditions
- Application is loaded on tablet device OR browser DevTools device emulation
- Virtual keyboard can be triggered (touch device or mobile browser)

### Test Steps
**Part 1: Keyboard Appearance**
1. Tap on filter name input field (FooterSection)
2. Observe virtual keyboard appearance
3. Verify keyboard doesn't cover the input field
4. Verify keyboard doesn't cover Save/Run buttons
5. Verify viewport scrolls to keep input field visible

**Part 2: Condition Value Fields**
6. Tap on value input field in a condition row
7. Observe virtual keyboard appearance
8. Verify keyboard doesn't cover:
   - The input field being edited
   - Other condition rows
   - Action buttons (Add, Copy, Group, Delete)
9. Verify viewport adjusts to show active input

**Part 3: Date Input Fields**
10. Tap on date input field
11. Observe keyboard/date picker behavior
12. Verify date picker is accessible (not covered by keyboard)
13. Verify keyboard doesn't interfere with date selection

**Part 4: Keyboard Dismissal**
14. Tap on input field (trigger keyboard)
15. Tap outside input field (on table or empty area)
16. Verify keyboard dismisses
17. Tap on another input field
18. Verify keyboard reappears and viewport adjusts

**Part 5: Form Submission**
19. Fill in filter name
20. Tap Save button
21. Verify keyboard dismisses when Save is tapped
22. Verify form submission works correctly
23. Test with Run button

**Part 6: Scroll Behavior**
24. Create multiple conditions (8-10 rows)
25. Scroll to bottom of table
26. Tap on bottom row's value field
27. Verify keyboard appears and input field remains visible
28. Verify table doesn't jump unexpectedly

### Expected Results
- ✅ **Virtual keyboard doesn't obstruct input fields** (viewport scrolls to show active field)
- ✅ **Virtual keyboard doesn't cover buttons** (Save/Run remain accessible)
- ✅ **Viewport adjusts automatically** when keyboard appears
- ✅ **Input fields remain visible** when keyboard is open
- ✅ **Keyboard dismisses correctly** when tapping outside or submitting
- ✅ **No layout jumps or shifts** when keyboard appears/disappears
- ✅ **Date picker is accessible** (not covered by keyboard)
- ✅ **Scroll behavior works correctly** with keyboard open
- ✅ **Form submission works** with keyboard open
- ✅ **Multiple input fields** can be accessed without issues

### Devices to Test:
- **iPad (iOS)** - Native keyboard
- **Android Tablet** - Native keyboard
- **Mobile browser** (Chrome, Safari) - Virtual keyboard

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach screenshots showing keyboard behavior, especially when it covers or doesn't cover UI elements_

### Notes
_Test on actual tablet devices for accurate keyboard behavior. Document any cases where keyboard obstructs UI elements._

---

## TC-085: Touch Device Tooltips and Focus States

**Priority:** Medium  
**Category:** UI/UX - Touch Accessibility

### Preconditions
- Application is loaded on tablet/touch device OR browser DevTools touch emulation
- Tooltips are implemented in the application

### Test Steps
**Part 1: Tooltip Accessibility**
1. Locate buttons with tooltips (hover over buttons on desktop)
2. On touch device, tap and hold button (long press)
3. Verify tooltip appears (if long-press triggers tooltip)
4. Alternative: Tap button to see if tooltip appears
5. Test tooltips on:
   - Add button
   - Copy button
   - Group button
   - Delete button
   - Filter Preview button
   - Archive toggle button
   - Help/info icons

**Part 2: Focus States**
6. Tap on an input field (filter name)
7. Verify focus indicator is visible (outline, border, etc.)
8. Tap on another input field
9. Verify focus moves and indicator updates
10. Tap on a button
11. Verify button shows focus state (if applicable)
12. Use keyboard navigation (if external keyboard connected)
13. Verify focus indicators work with keyboard

**Part 3: Touch Feedback**
14. Tap on a button
15. Verify visual feedback appears (color change, ripple effect, etc.)
16. Tap on checkbox
17. Verify checkbox shows touch feedback
18. Tap on dropdown
19. Verify dropdown shows touch feedback when opened

**Part 4: Screen Reader Compatibility**
20. Enable screen reader (VoiceOver on iOS, TalkBack on Android)
21. Navigate through interface using screen reader
22. Verify tooltips are announced (if accessible)
23. Verify focus states are announced
24. Verify button labels are announced correctly

**Part 5: ARIA Attributes**
25. Inspect elements with DevTools
26. Verify interactive elements have proper ARIA labels
27. Verify tooltips are associated with elements (aria-label, aria-describedby)
28. Verify focusable elements have proper roles

### Expected Results
- ✅ **Tooltips are accessible on touch devices** (via long-press or tap, OR alternative method)
- ✅ **Focus states are clearly visible** (high contrast, obvious indicator)
- ✅ **Touch feedback is provided** (visual indication on tap)
- ✅ **Focus indicators work** with both touch and keyboard navigation
- ✅ **Screen readers can access tooltips** (via ARIA attributes)
- ✅ **ARIA labels are present** for interactive elements
- ✅ **Focus order is logical** (tab order matches visual order)
- ✅ **No hover-only tooltips** (all tooltips accessible without hover)
- ✅ **Touch targets are adequately sized** (minimum 44px × 44px)
- ✅ **Visual feedback is immediate** (no delay on tap)

### Touch Devices to Test:
- **iPad (iOS)** - VoiceOver enabled
- **Android Tablet** - TalkBack enabled
- **Touch-enabled laptop** (if available)

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach screenshots showing tooltips, focus states, and touch feedback_

### Notes
_If tooltips are hover-only and not accessible on touch, document as a limitation. Verify that focus states are visible and touch feedback is provided for all interactive elements._

---

## TC-086: Tablet Performance - Hardware Constraints

**Priority:** High  
**Category:** Performance - Mobile Hardware

### Preconditions
- Application is loaded on tablet device (iPad, Android tablet) OR browser DevTools device emulation with CPU throttling
- Browser DevTools Performance tab available
- Multiple conditions can be created

### Test Steps
**Part 1: UI Responsiveness - Lag Measurement**
1. Open browser DevTools Performance tab
2. Start performance recording
3. Create 20-30 conditions rapidly:
   - Use Add button repeatedly
   - Fill in condition fields quickly
   - Switch between dropdowns
4. Stop recording
5. Measure UI lag during creation:
   - Measure input delay (time between tap and response)
   - Measure time from tap to UI update
   - Record maximum lag observed
6. **Verify lag is < 200ms** (target: < 200ms lag)
7. Check for frame drops (should maintain 60fps)

**Part 2: Memory Usage**
8. Open browser DevTools Memory tab
9. Take initial memory snapshot
10. Create 50 conditions
11. Perform copy/paste operations (10 cycles)
12. Create nested groups (5 levels deep)
13. Take memory snapshot
14. Compare memory usage
15. Verify no memory leaks

**Part 3: SQL Generation Performance**
16. Create 50 conditions
17. Measure SQL generation time (check console)
18. Create complex nested groups (10 conditions, 3 levels deep)
19. Measure SQL generation time
20. Verify SQL generation completes in reasonable time (< 1 second)

**Part 4: Scrolling Performance**
21. Create 100 conditions
22. Scroll through conditions table
23. Observe scrolling smoothness
24. Check for jank or stuttering
25. Measure FPS during scrolling (should be 60fps)

**Part 5: Filter Preview Performance**
26. Create 50 conditions with groups
27. Open Filter Preview
28. Measure time to render preview
29. Scroll through preview content
30. Verify preview is responsive

**Part 6: CPU Throttling Test**
31. Enable CPU throttling in DevTools (4x slowdown or 6x slowdown)
32. Repeat steps 3-30 with throttling enabled
33. Verify application remains usable (degraded but functional)
34. Document performance differences

### Expected Results
- ✅ **UI remains responsive** on tablet hardware (no freezing or long delays)
- ✅ **Input delay is minimal** (< 200ms between tap and response) **TARGET: < 200ms lag**
- ✅ **UI lag is < 200ms** (target requirement: < 200ms lag target)
- ✅ **Memory usage is stable** (no continuous growth, < 50MB increase for 50 conditions)
- ✅ **SQL generation completes quickly** (< 1 second for 50 conditions)
- ✅ **Scrolling is smooth** (60fps, no jank)
- ✅ **Filter Preview renders quickly** (< 500ms)
- ✅ **No memory leaks** (memory returns to baseline after cleanup)
- ✅ **Application handles CPU throttling** (still usable with 4x slowdown)
- ✅ **Frame rate remains stable** (no drops below 30fps)
- ✅ **Large datasets are manageable** (100+ conditions don't crash app)

### Performance Metrics to Record:
- **Input Delay (Tap to Response):** _____ milliseconds (Target: < 200ms)
- **Maximum UI Lag Observed:** _____ milliseconds (Target: < 200ms)
- **SQL Generation Time (50 conditions):** _____ milliseconds
- **Filter Preview Render Time:** _____ milliseconds
- **Memory Usage (50 conditions):** _____ MB
- **Memory Increase:** _____ MB
- **FPS During Scrolling:** _____ fps
- **Frame Drops:** _____ (count)

### Tablet Hardware to Test:
- **Low-end Tablet** (2GB RAM, older CPU)
- **Mid-range Tablet** (4GB RAM, modern CPU)
- **High-end Tablet** (8GB+ RAM, latest CPU)

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach performance profiling screenshots, memory snapshots, and FPS graphs_

### Notes
_**CRITICAL: Performance on tablet hardware must meet < 200ms lag target.** Test on actual tablet devices for accurate performance metrics. Measure and document lag times for all interactions. Use browser DevTools CPU throttling to simulate lower-end devices. Document any performance issues or optimizations needed if lag exceeds 200ms._

---

## TC-087: Long-Press vs Click - Dropdowns and Tooltips

**Priority:** Medium  
**Category:** UI/UX - Touch Interface

### Preconditions
- Application is loaded on tablet/touch device OR browser DevTools touch emulation enabled
- Touch gestures enabled in browser settings

### Test Steps
**Part 1: Dropdown Long-Press Behavior**
1. Tap on Object dropdown (first column)
2. Verify dropdown opens on single tap
3. Long-press (hold for 1-2 seconds) on Object dropdown
4. Observe behavior:
   - Does dropdown open?
   - Does context menu appear?
   - Does tooltip appear?
   - Any other behavior?
5. Test Column dropdown with long-press
6. Test Operator dropdown with long-press
7. Test Value dropdown (multi-select) with long-press

**Part 2: Tooltip Long-Press Behavior**
8. Long-press on Add button
9. Verify tooltip appears (if tooltip exists)
10. Long-press on Copy button
11. Verify tooltip appears
12. Long-press on Group button
13. Verify tooltip appears
14. Long-press on Delete button
15. Verify tooltip appears
16. Long-press on Filter Preview button
17. Verify tooltip appears
18. Long-press on Archive toggle button
19. Verify tooltip appears

**Part 3: Long-Press vs Single Tap Comparison**
20. Single tap on Add button
21. Observe immediate action (condition added)
22. Long-press on Add button
23. Observe if tooltip appears AND action still occurs, OR only tooltip appears
24. Repeat for Copy, Group, Delete buttons
25. Verify long-press doesn't interfere with single tap functionality

**Part 4: Long-Press Context Menu (if implemented)**
26. Long-press on condition row
27. Verify if context menu appears with options:
   - Copy
   - Delete
   - Group
   - Other actions
28. Verify context menu options are tap-able
29. Verify context menu closes on tap outside

### Expected Results
- ✅ **Dropdowns open on single tap** (primary interaction)
- ✅ **Long-press on dropdowns** shows tooltip OR context menu (if implemented)
- ✅ **Tooltips appear on long-press** for buttons (alternative to hover)
- ✅ **Single tap still works** (long-press doesn't break tap functionality)
- ✅ **Long-press doesn't trigger accidental actions** (no double-trigger)
- ✅ **Context menu appears on long-press** (if implemented)
- ✅ **Long-press duration is reasonable** (1-2 seconds, not too long)
- ✅ **Visual feedback during long-press** (if applicable)

### Touch Device Types to Test:
- **iPad (iOS)**
- **Android Tablet**
- **Touch-enabled laptop** (if available)

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach screenshots showing long-press behavior, tooltips, and context menus_

### Notes
_Document whether long-press is required for tooltips or if single tap shows tooltips. Verify that long-press doesn't interfere with normal tap interactions._

---

## TC-088: Touch Scrolling - Nested Groups and Condition Lists

**Priority:** High  
**Category:** UI/UX - Touch Interface

### Preconditions
- Application is loaded on tablet/touch device OR browser DevTools touch emulation enabled
- Multiple conditions and nested groups created

### Test Steps
**Part 1: Vertical Scrolling - Condition List**
1. Create 20-30 conditions
2. Verify vertical scrolling works:
   - Swipe up/down on conditions table
   - Smooth scrolling animation
   - No jank or stuttering
3. Scroll to top of list
4. Scroll to bottom of list
5. Verify all conditions are accessible via scrolling

**Part 2: Horizontal Scrolling - Wide Tables**
6. Create conditions with long column names or values
7. Set viewport to narrow width (768px)
8. Verify horizontal scrolling works:
   - Swipe left/right on conditions table
   - All columns accessible via horizontal scroll
   - Table headers scroll with content (if sticky)
9. Test momentum scrolling (quick swipe)
10. Verify scrolling stops smoothly

**Part 3: Nested Groups Scrolling**
11. Create nested groups (3-4 levels deep)
12. Create 10-15 conditions within nested groups
13. Scroll vertically through nested groups
14. Verify:
   - Parentheses/group indicators remain visible
   - Group boundaries are clear while scrolling
   - Scrolling doesn't break group structure visualization
15. Scroll horizontally (if needed)
16. Verify nested group structure remains intact

**Part 4: Multi-Touch Scrolling**
17. Use two fingers to scroll (pinch-to-zoom test)
18. Verify pinch gesture doesn't zoom (if zoom disabled)
19. Verify two-finger scroll works smoothly
20. Test scroll inertia (momentum scrolling)

**Part 5: Scroll Within Popovers/Dialogs**
21. Open Filter Preview popover
22. If preview content is long, verify scrolling works within popover
23. Open Multi-select dropdown popover
24. If dropdown has many options, verify scrolling works
25. Verify scroll doesn't close popover accidentally

**Part 6: Scroll Performance**
26. Create 100 conditions
27. Perform rapid vertical scrolling (fast swipe)
28. Observe frame rate (should maintain 60fps)
29. Check for scroll lag or delay
30. Verify smooth scrolling experience

### Expected Results
- ✅ **Vertical scrolling works smoothly** (swipe up/down navigates condition list)
- ✅ **Horizontal scrolling works** (swipe left/right navigates wide tables)
- ✅ **Nested groups remain visible** during scrolling (group indicators don't disappear)
- ✅ **Momentum scrolling works** (smooth deceleration after swipe)
- ✅ **No scroll conflicts** (vertical and horizontal scrolling don't interfere)
- ✅ **Scroll within popovers works** (popover content scrolls independently)
- ✅ **Multi-touch scrolling works** (two-finger scroll supported)
- ✅ **No accidental actions** during scrolling (no triggers while scrolling)
- ✅ **Scroll performance is smooth** (60fps, no lag)
- ✅ **All content accessible** via scrolling (no hidden elements)

### Touch Device Types to Test:
- **iPad (iOS)**
- **Android Tablet**
- **Touch-enabled laptop** (if available)

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach screenshots showing scrolling behavior, especially with nested groups_

### Notes
_Test on actual tablet devices for accurate touch scrolling behavior. Verify that nested group structure remains clear and accessible during scrolling._

---

## TC-089: Onscreen Keyboard Overlay - Input Field Visibility

**Priority:** High  
**Category:** UI/UX - Mobile Accessibility

### Preconditions
- Application is loaded on tablet device OR browser DevTools device emulation
- Virtual keyboard can be triggered (touch device or mobile browser)
- Multiple conditions exist

### Test Steps
**Part 1: Filter Name Input Field**
1. Scroll to FooterSection (bottom of page)
2. Tap on filter name input field
3. Verify virtual keyboard appears
4. Verify:
   - Filter name input field remains visible above keyboard
   - Input field is not covered by keyboard
   - Viewport scrolls/adjusts to show input field
5. Type text in filter name field
6. Verify text is visible while typing

**Part 2: Condition Value Input Fields**
7. Scroll to middle of conditions table
8. Tap on value input field in a condition row
9. Verify virtual keyboard appears
10. Verify:
   - Value input field remains visible above keyboard
   - Input field is not covered by keyboard
   - Viewport scrolls/adjusts to show input field
   - Other condition rows are still accessible (if scrolled)
11. Type text in value field
12. Verify text is visible while typing

**Part 3: Bottom Row Value Fields**
13. Create 10-15 conditions (scrollable table)
14. Scroll to bottom of conditions table
15. Tap on value input field in bottom row
16. Verify:
   - Value input field remains visible above keyboard
   - Keyboard doesn't cover the input field
   - Viewport adjusts to show input field
   - Table doesn't jump unexpectedly
17. Type text in value field
18. Verify text is visible

**Part 4: Footer Buttons Visibility**
19. Tap on filter name input field (trigger keyboard)
20. Verify Save and Run buttons:
   - Remain visible above keyboard
   - OR are accessible via scrolling
   - Are not covered by keyboard
21. Verify buttons are tappable when keyboard is open
22. Tap Save button (with keyboard open)
23. Verify form submission works

**Part 5: Date Input Fields**
24. Create condition with date column
25. Tap on date input field
26. Verify:
   - Date picker/input remains visible above keyboard
   - Keyboard doesn't cover date picker
   - Date selection is accessible
27. If date picker opens, verify it's not obscured by keyboard

**Part 6: Multiple Input Field Switching**
28. Tap on filter name input (keyboard appears)
29. Tap on condition value input (different field)
30. Verify:
   - Keyboard remains open
   - Viewport adjusts to show new input field
   - Previous input field state is preserved
31. Switch between 3-4 different input fields
32. Verify all remain accessible

### Expected Results
- ✅ **Filter name input field remains visible** when keyboard appears (not covered)
- ✅ **Condition value input fields remain visible** when keyboard appears
- ✅ **Bottom row inputs remain visible** (viewport adjusts for keyboard)
- ✅ **Save and Run buttons remain accessible** (not covered by keyboard)
- ✅ **Date input fields remain visible** (date picker accessible)
- ✅ **Viewport adjusts automatically** when keyboard appears
- ✅ **No layout jumps or shifts** when switching between input fields
- ✅ **Multiple input fields can be accessed** without keyboard covering them
- ✅ **Text is visible while typing** (input field content not obscured)
- ✅ **Buttons remain tappable** when keyboard is open

### Devices to Test:
- **iPad (iOS)** - Native keyboard
- **Android Tablet** - Native keyboard
- **Mobile browser** (Chrome, Safari) - Virtual keyboard

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach screenshots showing keyboard overlay behavior, especially when it covers or doesn't cover UI elements_

### Notes
_Test on actual tablet devices for accurate keyboard behavior. Document any cases where keyboard obstructs input fields or buttons. Verify viewport adjustment works correctly._

---

## TC-090: Redo Functionality - Stack Consistency

**⚠️ NOT APPLICABLE - Feature Not Implemented**  
**Reason:** No undo/redo functionality implemented in the codebase.

**Priority:** Medium  
**Category:** Functional - Undo/Redo

### Preconditions
- Application is loaded
- Undo functionality is implemented (tested in TC-055, TC-069)
- Redo functionality is implemented

### Test Steps
**Part 1: Basic Redo After Undo**
1. Perform an action: Create a group with 2 conditions
2. Execute Undo (Ctrl+Z or Undo button)
3. Verify group is removed
4. Execute Redo (Ctrl+Y or Ctrl+Shift+Z or Redo button)
5. Verify group is restored
6. Verify state matches original before undo

**Part 2: Multiple Undo/Redo Operations**
7. Perform 5 different actions:
   - Action 1: Add condition
   - Action 2: Create group
   - Action 3: Copy conditions
   - Action 4: Delete condition
   - Action 5: Change grouping operator
8. Execute Undo 3 times (Ctrl+Z × 3)
9. Verify last 3 actions are undone in reverse order
10. Execute Redo 2 times (Ctrl+Y × 2)
11. Verify 2 actions are redone in correct order
12. Execute Undo 1 time
13. Execute Redo 1 time
14. Verify state is consistent at each step

**Part 3: Redo Stack Consistency**
15. Perform 3 actions: Add condition, Create group, Copy
16. Execute Undo 3 times (undo all 3 actions)
17. Perform new action: Delete condition
18. Verify redo stack is cleared (new action breaks redo chain)
19. Verify Redo button is disabled or doesn't restore old actions
20. Execute Undo 1 time
21. Verify only new action is undone

**Part 4: Redo After Save**
22. Perform action: Create group
23. Execute Undo
24. Save filter (or perform non-undoable action)
25. Verify Redo is disabled or doesn't work after save
26. Verify redo stack is cleared after save

**Part 5: Redo Depth and Limits**
27. Perform 20 actions (add conditions, create groups, etc.)
28. Execute Undo 10 times
29. Execute Redo 10 times
30. Verify all redos work correctly
31. Verify redo stack maintains correct order
32. Check if there's a maximum redo depth limit

**Part 6: Redo with Complex Nested Groups**
33. Create nested groups (3 levels deep)
34. Execute Undo (remove last group)
35. Execute Redo
36. Verify nested group structure is restored correctly
37. Verify SQL query matches restored state

### Expected Results
- ✅ **Redo restores undone actions** correctly
- ✅ **Redo works after single undo** (basic functionality)
- ✅ **Multiple redos work** (redo stack maintains order)
- ✅ **Redo stack is consistent** (actions redone in correct order)
- ✅ **New action clears redo stack** (can't redo after new action)
- ✅ **Save clears redo stack** (redo unavailable after save)
- ✅ **Redo depth is reasonable** (10-50 actions, or documented limit)
- ✅ **Complex structures restore correctly** (nested groups redo properly)
- ✅ **SQL query updates** when redo is executed
- ✅ **UI state matches redo state** (visual representation correct)

### Keyboard Shortcuts to Test:
- **Ctrl+Y** (Windows/Linux)
- **Ctrl+Shift+Z** (Alternative)
- **Cmd+Shift+Z** (Mac)
- **Redo button** (if available in UI)

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [x] NOT APPLICABLE - Feature not implemented (no undo/redo functionality)

### Screenshots
_Attach screenshots showing redo functionality, especially redo stack consistency_

### Notes
**NOT APPLICABLE:** Undo/Redo functionality is not implemented.

---

## TC-091: Backend Timeout/Retry Behavior - Delayed API Response

**⚠️ NOT APPLICABLE - Feature Not Implemented**  
**Reason:** No backend API calls implemented. Save/Run only use `console.log`.

**Priority:** Medium  
**Category:** Functional - Backend Integration

**Priority:** High  
**Category:** Functional - Error Handling

### Preconditions
- Application is loaded
- Browser DevTools Network tab available
- Backend API can be throttled or delayed (OR network throttling in DevTools)
- onSave and onRun callbacks are implemented

### Test Steps
**Part 1: Simulate Delayed Save Response**
1. Open browser DevTools (F12)
2. Go to Network tab
3. Enable Network throttling: "Slow 3G" or "Fast 3G" (2-3 second delay)
4. Create 2-3 conditions
5. Enter filter name: "Timeout Test Filter"
6. Click Save button
7. Observe behavior:
   - Does Save button show loading state?
   - Does button become disabled during request?
   - Is there a loading spinner or indicator?
8. Wait for response (2-3 seconds)
9. Verify:
   - Save completes successfully
   - No double-submit occurred
   - Success message appears
   - Filter is saved correctly

**Part 2: Prevent Double-Submit**
10. Disable network throttling
11. Click Save button
12. Immediately click Save button again (before response)
13. Verify:
   - Second click is ignored (button disabled)
   - OR only one request is sent
   - No duplicate filters created
   - Single success message appears
14. Verify network tab shows only one save request

**Part 3: UI Freeze Prevention**
15. Enable Network throttling: "Slow 3G" (2-3 second delay)
16. Click Save button
17. While waiting for response, try to:
   - Add a new condition
   - Modify existing condition
   - Click other buttons
   - Interact with UI
18. Verify:
   - UI remains responsive (not frozen)
   - Other actions can be performed (if allowed)
   - OR appropriate loading state prevents actions
   - No UI freeze or lag

**Part 4: Run Query with Delay**
19. Create 3-4 conditions
20. Enable Network throttling: "Slow 3G"
21. Click Run button
22. Observe behavior:
   - Does Run button show loading state?
   - Is button disabled during request?
   - Is there a loading indicator?
23. Wait for response (2-3 seconds)
24. Verify:
   - Query runs successfully
   - Results are displayed (if applicable)
   - No double-submit occurred
   - UI remains responsive

**Part 5: Request Cancellation (if implemented)**
25. Click Save button
26. Immediately navigate away or close tab
27. Verify:
   - Request is cancelled (if cancellation implemented)
   - OR request completes in background
   - No errors in console

**Part 6: Error Handling with Timeout**
28. Simulate network failure (Offline mode in DevTools)
29. Click Save button
30. Verify:
   - Error message appears after timeout
   - User is notified of failure
   - Retry option is available (if implemented)
   - UI recovers gracefully

### Expected Results
- ✅ **Save button shows loading state** during delayed response (disabled, spinner, etc.)
- ✅ **No double-submit occurs** (button disabled or request deduplicated)
- ✅ **UI remains responsive** during delayed response (not frozen)
- ✅ **Single request sent** (network tab shows one request)
- ✅ **Success message appears** after successful save (even with delay)
- ✅ **Run button handles delay** correctly (loading state, no double-submit)
- ✅ **Error handling works** (timeout shows error message)
- ✅ **Retry mechanism works** (if implemented)
- ✅ **Request can be cancelled** (if cancellation implemented)
- ✅ **No console errors** during delayed response

### Network Conditions to Test:
- **Slow 3G:** ~2-3 second delay
- **Fast 3G:** ~1 second delay
- **Offline:** Network failure simulation

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [x] NOT APPLICABLE - Feature not implemented (no backend API calls)

### Screenshots
_Attach screenshots showing loading states, network requests, and error messages_

### Notes
**NOT APPLICABLE:** No backend API calls implemented. Save/Run only use `console.log`, so timeout/retry behavior cannot be tested.

---

## TC-092: Tablet Orientation Handling - Landscape ↔ Portrait

**Priority:** High  
**Category:** UI/UX - Responsive Design

### Preconditions
- Application is loaded on tablet device OR browser DevTools device emulation
- Tablet supports orientation change (OR browser can simulate orientation)
- Multiple conditions and groups exist

### Test Steps
**Part 1: Portrait to Landscape Transition**
1. Set tablet to portrait orientation (or browser viewport: 768px × 1024px)
2. Create 5-10 conditions
3. Create 2-3 groups
4. Note layout appearance in portrait
5. Rotate tablet to landscape (or change viewport: 1024px × 768px)
6. Observe layout changes:
   - Does table resize correctly?
   - Do columns adjust width?
   - Do buttons wrap differently?
   - Is content still accessible?
7. Verify no content is cut off or hidden
8. Verify all interactive elements remain accessible

**Part 2: Landscape to Portrait Transition**
9. Set tablet to landscape orientation (1024px × 768px)
10. Create 5-10 conditions
11. Note layout appearance in landscape
12. Rotate tablet to portrait (768px × 1024px)
13. Observe layout changes:
   - Does table adapt to narrower width?
   - Do columns resize appropriately?
   - Are buttons rearranged?
   - Is horizontal scrolling needed?
14. Verify layout reflows gracefully
15. Verify no overlapping elements

**Part 3: Multiple Orientation Switches**
16. Start in portrait orientation
17. Switch to landscape
18. Switch back to portrait
19. Switch to landscape again
20. Verify layout consistency at each switch
21. Verify no layout bugs or glitches
22. Verify state is preserved (conditions, groups, filter name)

**Part 4: Filter Preview in Different Orientations**
23. Create conditions and groups
24. Open Filter Preview in portrait orientation
25. Verify preview content fits viewport
26. Rotate to landscape while preview is open
27. Verify preview adapts to landscape
28. Verify preview content remains readable
29. Close preview and verify main layout is correct

**Part 5: Input Fields and Keyboard**
30. Set to portrait orientation
31. Tap on filter name input field
32. Verify keyboard appears and input is visible
33. Rotate to landscape while keyboard is open
34. Verify:
   - Input field remains visible
   - Keyboard adapts to orientation
   - Layout adjusts correctly
35. Dismiss keyboard
36. Verify layout is correct in landscape

**Part 6: Scrolling Behavior**
37. Create 20-30 conditions
38. Set to portrait orientation
39. Scroll through conditions table
40. Rotate to landscape while scrolling
41. Verify:
   - Scroll position is maintained (or reset appropriately)
   - Scrolling works correctly in new orientation
   - No scroll bugs or jumps

**Part 7: Nested Groups in Different Orientations**
42. Create nested groups (3 levels deep)
43. View in portrait orientation
44. Verify group structure is clear
45. Rotate to landscape
46. Verify group structure remains clear
47. Verify parentheses/indicators are visible
48. Verify SQL preview adapts to orientation

### Expected Results
- ✅ **Layout reflows gracefully** when orientation changes (portrait ↔ landscape)
- ✅ **Table resizes correctly** (columns adjust to new width)
- ✅ **Buttons wrap/rearrange** appropriately for new orientation
- ✅ **No content is cut off** or hidden after rotation
- ✅ **All interactive elements remain accessible** after rotation
- ✅ **State is preserved** (conditions, groups, filter name) during rotation
- ✅ **Filter Preview adapts** to new orientation
- ✅ **Input fields remain visible** when keyboard is open during rotation
- ✅ **Scrolling works correctly** in both orientations
- ✅ **Nested groups remain clear** in both orientations
- ✅ **No layout bugs or glitches** when switching orientations
- ✅ **Multiple orientation switches** work correctly without issues

### Orientations to Test:
- **Portrait:** 768px × 1024px (iPad portrait)
- **Landscape:** 1024px × 768px (iPad landscape)
- **Large Tablet Portrait:** 1024px × 1366px
- **Large Tablet Landscape:** 1366px × 1024px

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach screenshots showing layout in portrait and landscape orientations, and during transition_

### Notes
_Test on actual tablet devices for accurate orientation behavior. Use browser DevTools device emulation if physical tablet is not available. Verify that layout reflows gracefully and no content is lost or hidden during orientation changes._

---

---

## TC-093: Text Field Value Length Limit (255 Characters)

**Test Case ID:** TC-093  
**Test Case Name:** Text Field Value Length Limit  
**Priority:** High  
**Test Type:** Input Validation  
**Device:** Desktop + Tablet

### Preconditions
- Query Builder application is open
- At least one condition row is available
- A text-type field is selected (e.g., Email, Name, etc.)

### Test Steps
1. Select an object (e.g., "Users")
2. Select a text-type column (e.g., "Email")
3. Select an operator that accepts text input (e.g., "contains", "=")
4. In the value input field, attempt to type more than 255 characters
5. Observe behavior when reaching 255 characters
6. Try pasting text longer than 255 characters
7. Verify error message appears (if applicable)

### Expected Results
- ✅ **Input stops at 255 characters** - Cannot type beyond 255 characters
- ✅ **Paste is truncated** - Pasting text longer than 255 characters truncates to 255 characters
- ✅ **Error message shown** - Error message: "Value too long. Maximum length is 255 characters."
- ✅ **Error clears** - Error message clears after appropriate action or timeout
- ✅ **SQL generation works** - SQL generates correctly with truncated value (if truncated)
- ✅ **Visual feedback** - Input field shows character limit visually (if implemented)

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach screenshots showing input field with 255+ characters and error message_

### Notes
_Verify that the limit applies to all text-type value inputs. Test with different operators (contains, =, starts with, ends with). Verify behavior on both desktop and tablet devices._

---

## TC-094: Filter Name Length Limit (60 Characters)

**Test Case ID:** TC-094  
**Test Case Name:** Filter Name Length Limit  
**Priority:** High  
**Test Type:** Input Validation  
**Device:** Desktop + Tablet

### Preconditions
- Query Builder application is open
- At least one complete condition exists
- Ready to save a filter

### Test Steps
1. Create and complete at least one condition
2. Navigate to the filter name input field in the footer
3. Attempt to type more than 60 characters in the filter name field
4. Observe behavior when reaching 60 characters
5. Try pasting a filter name longer than 60 characters
6. Attempt to save with a filter name longer than 60 characters
7. Verify error message appears (if applicable)

### Expected Results
- ✅ **Input stops at 60 characters** - Cannot type beyond 60 characters
- ✅ **Paste is truncated** - Pasting text longer than 60 characters truncates to 60 characters
- ✅ **Error message shown** - Error message: "Filter name is too long. Maximum length is 60 characters."
- ✅ **Save prevented** - Cannot save filter with name longer than 60 characters
- ✅ **Error clears** - Error message clears after appropriate action or timeout
- ✅ **Visual feedback** - Input field shows character limit visually (if implemented)

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach screenshots showing filter name field with 60+ characters and error message_

### Notes
_Verify that the limit applies consistently. Test on both desktop and tablet devices. Verify that the limit is enforced both during typing and when pasting._

---

## TC-095: Paste Row Auto-Scroll Visibility

**Test Case ID:** TC-095  
**Test Case Name:** Paste Row Auto-Scroll Visibility  
**Priority:** High  
**Test Type:** UI/UX Behavior  
**Device:** Desktop + Tablet

### Preconditions
- Query Builder application is open
- Multiple conditions exist (at least 10-15 rows)
- Table is scrollable (conditions extend beyond visible area)

### Test Steps
**Part 1: Basic Auto-Scroll**
1. Create 15-20 conditions in the table
2. Scroll down so that the first few rows are not visible
3. Select one or more complete conditions
4. Click the "Copy" button (or use Ctrl+C)
5. Observe copy notification appears
6. Observe paste row behavior

**Part 2: Scroll to First Paste Row**
7. Verify first paste row becomes visible
8. Verify table scrolls smoothly to show first paste row
9. Verify paste row indicator ("Paste Here" button) is visible
10. Verify scrolling animation is smooth (not jarring)

**Part 3: Visibility in Different Positions**
11. Scroll to middle of table
12. Select conditions
13. Copy conditions
14. Verify paste row scrolls into view if not visible
15. Scroll to bottom of table
16. Copy conditions
17. Verify paste row scrolls to top if needed

**Part 4: Multiple Paste Rows**
18. Copy conditions
19. Verify all paste rows appear when hovering
20. Verify scrolling works for different paste row positions
21. Hover over different paste row locations
22. Verify each paste row scrolls into view when hovered (if needed)

**Part 5: Cancel Copy**
23. Copy conditions
24. Click "Cancel Copy" button
25. Verify paste rows disappear
26. Verify no scrolling occurs after cancel

### Expected Results
- ✅ **Copy notification appears** - Notification shows: "Copied X row(s)."
- ✅ **First paste row visible** - First paste row (at index 0) becomes visible immediately
- ✅ **Auto-scroll activates** - Table automatically scrolls to show first paste row when copy happens
- ✅ **Smooth scrolling** - Scrolling animation is smooth (not instant/jarring)
- ✅ **Scrolling within container** - Scrolling happens within table container, not entire page
- ✅ **Visibility maintained** - Paste row remains visible after scroll
- ✅ **Paste row indicator visible** - "Paste Here" button/indicator is clearly visible
- ✅ **Works from any position** - Scrolling works regardless of current scroll position
- ✅ **Multiple paste rows work** - All paste rows appear and can be scrolled to when hovered
- ✅ **Cancel works correctly** - Canceling copy removes paste rows without scrolling

### Actual Result
_To be filled by QA_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach screenshots showing:_
- _Table before copy (with many conditions)_
- _Copy notification appearing_
- _First paste row visible after scroll_
- _Smooth scrolling animation in progress_

### Notes
_This test verifies the fix for paste row visibility in long tables. Test with varying numbers of conditions (10, 20, 30+). Verify scrolling works on both desktop (mouse scroll) and tablet (touch scroll). Test edge cases like copying when already at top of table or bottom of table._

---

## TC-096: Paste Workflow Visibility - UI Cue Verification

**Test Case ID:** TC-096  
**Test Case Name:** Paste Workflow Visibility - UI Cue Verification  
**Priority:** High  
**Test Type:** UI/UX Behavior  
**Device:** Desktop + Tablet  
**Browsers Required:** Chrome, Firefox, Edge

### Preconditions
- Query Builder application is open
- Multiple conditions exist (at least 5 rows)
- Table is scrollable (if many conditions)

### Test Steps
**Part 1: Copy and Verify UI Cues**
1. Select one or more complete conditions
2. Click "Copy" button (or use Ctrl+C)
3. Observe copy notification appears
4. Verify copy notification text: "Copied X row(s)."
5. Verify copy notification is visible and readable
6. Verify "Cancel Copy" button appears in ActionBar
7. Observe paste row indicators appear

**Part 2: Explicit Paste Row Visibility Check**
8. Verify first paste row (at index 0) becomes visible
9. Verify paste row shows visual indicator ("Paste Here" button)
10. Verify paste row has dashed border or visual separator
11. Verify paste row is positioned correctly (top of table)
12. Scroll down (if many conditions) and verify paste rows appear between conditions
13. Hover over paste row locations
14. Verify paste row indicator appears on hover

**Part 3: Visual Feedback Verification**
15. Verify paste row has blue/primary color highlighting
16. Verify paste row has ContentPaste icon visible
17. Verify paste row text is readable ("Paste Here" or similar)
18. Verify paste row has adequate size for clicking/tapping
19. Verify paste row is distinguishable from regular condition rows

**Part 4: Copy Notification Persistence**
20. Verify copy notification remains visible for at least 2-3 seconds
21. Verify copy notification auto-dismisses after timeout
22. Verify paste rows remain visible after notification dismisses
23. Click "Cancel Copy" button
24. Verify copy notification changes to "Copy cancelled."
25. Verify paste rows disappear

### Expected Results
- ✅ **Copy notification appears** - Shows "Copied X row(s)." immediately
- ✅ **Copy notification visible** - Positioned clearly in ActionBar
- ✅ **Cancel Copy button appears** - Visible in ActionBar after copy
- ✅ **Paste row visible at top** - First paste row (index 0) clearly visible
- ✅ **Paste row indicators appear** - Between all conditions when clipboard has content
- ✅ **Visual indicator clear** - Dashed border or visual separator distinguishes paste rows
- ✅ **Paste button visible** - "Paste Here" button with icon clearly visible
- ✅ **Blue/primary color highlighting** - Paste row uses primary color scheme
- ✅ **Adequate size for interaction** - Paste row is large enough to click/tap easily
- ✅ **Distinguishable from conditions** - Clearly different from regular condition rows
- ✅ **Notification persists** - Copy notification visible for appropriate duration
- ✅ **Cancel works** - Canceling copy removes paste rows and updates notification

### Actual Result
_To be filled by QA_

### Browser Used
_Chrome / Firefox / Edge / Safari_

### Device Used
_Desktop (resolution) / Tablet (device/orientation)_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach screenshots showing:_
- _Copy notification appearance_
- _Paste row visibility at top of table_
- _Paste row indicators between conditions_
- _Visual highlighting and indicators_

### Notes
_This test explicitly verifies UI cues for paste workflow. Ensure paste rows are clearly visible and distinguishable. Test on both desktop and tablet to verify touch targets are adequate._

---

## TC-097: Tablet-Specific Touch Coverage - Long-Press, Dropdown Scrolling, Soft-Keyboard

**Test Case ID:** TC-097  
**Test Case Name:** Tablet-Specific Touch Coverage  
**Priority:** High  
**Test Type:** Touch Interaction  
**Device:** Tablet  
**Browsers Required:** Chrome (Android), Safari (iPad), Edge (if available)

### Preconditions
- Application is loaded on tablet device OR browser DevTools touch emulation enabled
- Touch gestures enabled in browser settings
- Multiple dropdown options available (for scrolling test)
- Virtual keyboard can be triggered

### Test Steps
**Part 1: Long-Press Interactions**
1. Locate a dropdown (e.g., Object dropdown, Column dropdown)
2. Long-press (hold for 2+ seconds) on dropdown button
3. Verify dropdown opens (if long-press triggers)
4. Verify dropdown shows options
5. Long-press on a dropdown option
6. Verify option behavior (selects or shows context menu if applicable)
7. Long-press on "Paste Here" button
8. Verify paste row behavior (does it paste or show menu?)
9. Long-press on condition row checkbox
10. Verify checkbox behavior (selects or shows context menu)

**Part 2: Dropdown Scrolling with Friction Testing**
11. Open Object dropdown
12. Verify dropdown shows scrollable list (if many options)
13. Use touch scroll (drag finger up/down) in dropdown
14. Verify scrolling is smooth (no jank or stuttering)
15. Test scroll friction:
    - Quick flick scroll (fast swipe)
    - Slow drag scroll (slow movement)
    - Momentum scrolling (scroll continues after release)
16. Verify scrolling decelerates naturally (not abrupt stop)
17. Verify no scroll lag or delay
18. Verify options remain selectable while scrolling
19. Scroll to bottom of dropdown
20. Verify all options are accessible
21. Select an option near bottom while scrolling
22. Verify selection works correctly (no double-tap needed)
23. Open Column dropdown (after selecting object with many columns)
24. Verify dropdown scrolling works smoothly for column options
25. Test rapid scrolling up and down
26. Verify no visual glitches or rendering issues
27. Open Operator dropdown
28. Verify dropdown scrolling works smoothly for operator options
29. Test scroll friction in multi-select dropdown (if applicable)

**Part 3: Multi-Select Dropdown Scrolling**
24. Select an object with multi-select column (e.g., Status with IN operator)
25. Open value dropdown (multi-select)
26. Verify dropdown shows scrollable list
27. Touch scroll through options
28. Verify scrolling is smooth
29. Tap to select multiple options while scrolling
30. Verify selections persist while scrolling
31. Scroll to bottom of multi-select dropdown
32. Verify all options accessible
33. Select options near bottom
34. Verify selections work correctly

**Part 4: Soft-Keyboard Overlay - Comprehensive Testing**
35. Tap on filter name input field (footer)
36. Verify virtual keyboard appears smoothly (no delay)
37. Verify filter name input scrolls/positions above keyboard (not hidden)
38. Verify Save/Run buttons remain visible and accessible (not hidden by keyboard)
39. Verify footer section adjusts to accommodate keyboard
40. Verify viewport scrolls if needed to show input field
41. Type filter name while keyboard is visible
42. Verify typing works correctly (no input lag)
43. Verify cursor remains visible in input field
44. Verify input field doesn't lose focus unexpectedly
45. Test keyboard dismiss:
    - Tap outside input field (on table or empty area)
    - Tap keyboard dismiss button (if available)
    - Tap on another input field
46. Verify keyboard dismisses smoothly
47. Verify layout returns to normal position
48. Tap on text value input field (in condition row - middle of table)
49. Verify virtual keyboard appears
50. Verify input field scrolls into view above keyboard
51. Verify input field remains visible and accessible
52. Verify table scrolling works with keyboard open (if needed)
53. Verify paste row indicators remain visible (if clipboard has content)
54. Verify no UI elements are obscured by keyboard
55. Type value while keyboard is visible
56. Verify typing works correctly (characters appear immediately)
57. Verify input validation works with keyboard open
58. Scroll table while keyboard is open
59. Verify input field stays in view
60. Dismiss keyboard
61. Verify layout returns to normal
62. Test keyboard overlay with many conditions (10+ rows)
63. Tap on value input field near bottom of table
64. Verify table scrolls to show input above keyboard
65. Verify footer buttons remain accessible

**Part 5: Touch Scrolling in Long Lists**
51. Create 50+ conditions
52. Verify conditions table is scrollable
53. Use touch scroll (drag finger) to scroll through conditions
54. Verify scrolling is smooth
55. Verify scrolling works in both directions (up/down)
56. Scroll to bottom of table
57. Verify all conditions accessible
58. Scroll to top of table
59. Verify smooth scrolling experience
60. While scrolling, try to interact with condition row
61. Verify interactions work correctly after scroll stops

### Expected Results
- ✅ **Long-press works** - Long-press triggers appropriate actions (dropdown opens, etc.)
- ✅ **Long-press doesn't interfere** - Regular tap still works correctly
- ✅ **Dropdown scrolling smooth** - Touch scrolling in dropdowns is smooth and responsive (no jank)
- ✅ **Scroll friction natural** - Scrolling decelerates naturally (momentum scrolling works)
- ✅ **No scroll lag** - No delay or lag when scrolling dropdowns
- ✅ **Options accessible** - All dropdown options accessible via scrolling
- ✅ **Multi-select scrolling works** - Scrolling works in multi-select dropdowns
- ✅ **Selections persist** - Selected options remain selected while scrolling
- ✅ **Can select while scrolling** - Options can be selected without waiting for scroll to stop
- ✅ **No visual glitches** - No rendering issues during rapid scrolling
- ✅ **Soft-keyboard appears smoothly** - Virtual keyboard appears without delay
- ✅ **Input scrolls into view** - Input fields automatically scroll above keyboard
- ✅ **Input visible above keyboard** - Input fields remain visible above keyboard
- ✅ **Save/Run buttons visible** - Footer buttons remain visible and accessible (not hidden)
- ✅ **Footer adjusts** - Footer section adjusts to accommodate keyboard
- ✅ **Viewport scrolls if needed** - Page scrolls if input field would be hidden
- ✅ **No UI obstruction** - Keyboard doesn't hide critical UI elements
- ✅ **Typing responsive** - Typing in inputs works correctly with keyboard visible (no lag)
- ✅ **Cursor visible** - Cursor remains visible in input field
- ✅ **Focus maintained** - Input field doesn't lose focus unexpectedly
- ✅ **Keyboard dismisses smoothly** - Keyboard can be dismissed and layout returns to normal
- ✅ **Table scrolling with keyboard** - Table can scroll while keyboard is open
- ✅ **Input stays in view** - Input field stays visible when scrolling table with keyboard open
- ✅ **Touch scrolling smooth** - Scrolling through long condition lists is smooth
- ✅ **No scroll conflicts** - Scrolling doesn't interfere with other touch interactions

### Actual Result
_To be filled by QA_

### Browser Used
_Chrome (Android) / Safari (iPad) / Edge_

### Device Used
_iPad / Android Tablet (model) - Portrait / Landscape_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach screenshots showing:_
- _Long-press interaction_
- _Dropdown scrolling in action_
- _Soft-keyboard overlay with input visible_
- _Save/Run buttons visible above keyboard_
- _Touch scrolling in long condition list_

### Notes
_**CRITICAL: Test on actual tablet devices for accurate touch behavior.** Document any issues with long-press, dropdown scrolling, or keyboard overlay. Verify all touch interactions work smoothly without conflicts._

---

## TC-098: Performance Stress Test - Many Conditions (≥100)

**Test Case ID:** TC-098  
**Test Case Name:** Performance Stress Test - Many Conditions  
**Priority:** High  
**Test Type:** Performance  
**Device:** Desktop + Tablet  
**Browsers Required:** Chrome (for DevTools Performance tab)

### Preconditions
- Application is loaded
- Browser DevTools Performance tab available
- Browser DevTools Memory tab available
- Ready to create many conditions

### Test Steps
**Part 1: Create Many Conditions**
1. Open browser DevTools Performance tab
2. Start performance recording
3. Create 100+ conditions rapidly (use Add Condition button repeatedly)
4. Stop performance recording
5. Verify all conditions appear in table
6. Verify table is scrollable
7. Analyze performance recording:
   - Check FPS (should remain ≥30 FPS)
   - Check rendering time
   - Check JavaScript execution time
   - Check memory usage

**Part 2: Scrolling Performance**
8. Scroll to top of conditions table
9. Start performance recording
10. Scroll smoothly from top to bottom
11. Stop performance recording
12. Verify scrolling is smooth (no stuttering)
13. Analyze FPS during scroll (should remain ≥30 FPS)
14. Verify no lag or freeze during scroll
15. Scroll back to top
16. Verify smooth scrolling in reverse direction

**Part 3: Interaction Performance & Typing Latency**
17. With 100+ conditions visible
18. Click on a condition row (middle of list)
19. Verify click response is immediate (<100ms)
20. **Typing Latency Testing:**
21. Focus on a text value input field
22. Start typing rapidly (10+ characters per second)
23. Measure time between keypress and character appearing on screen
24. Verify typing lag is minimal (<50ms per character)
25. Verify no characters are dropped or delayed
26. Verify cursor position updates immediately
27. Verify input field remains responsive during rapid typing
28. Type 50+ characters rapidly
29. Verify all characters appear correctly (no loss)
30. Verify performance remains consistent throughout
31. **Additional Interaction Tests:**
32. Modify condition value
33. Verify typing lag is minimal (<50ms)
34. Select checkbox on condition row
35. Verify selection response is immediate
36. Click "Copy" button with multiple conditions selected
37. Verify copy operation completes quickly (<200ms)
38. Verify paste rows appear without delay
39. Test with 150+ conditions
40. Verify all interactions remain responsive
41. Verify typing latency remains <50ms with 150+ conditions
42. Test with 200+ conditions (if possible)
43. Verify application doesn't freeze or become unresponsive
44. Verify typing latency remains acceptable (<100ms max with 200+ conditions)

**Part 4: SQL Generation Performance**
41. With 100+ conditions
42. Open Filter Preview (SQL Preview)
43. Start performance recording
44. Measure SQL generation time
45. Stop performance recording
46. Verify SQL generates correctly
47. Verify SQL generation completes in <500ms
48. Close Filter Preview
49. Modify a condition value
50. Open Filter Preview again
51. Verify SQL regenerates quickly (<500ms)
52. Test with 150+ conditions
53. Verify SQL generation still completes in <500ms
54. Test with 200+ conditions (if possible)
55. Verify SQL generation completes (may take longer but should complete)

**Part 5: Memory Stability**
38. Open browser DevTools Memory tab
39. Take heap snapshot (baseline)
40. Create 100+ conditions
41. Take heap snapshot (after creation)
42. Compare memory usage (should not exceed 50MB increase)
43. Delete 50 conditions
44. Take heap snapshot (after deletion)
45. Verify memory is released (garbage collection works)
46. Repeat create/delete cycle 5 times
47. Take final heap snapshot
48. Verify no memory leaks (memory should stabilize)

**Part 6: Grouping Performance**
49. With 100+ conditions
50. Select 10 conditions for grouping
51. Click "Group" button
52. Verify grouping completes quickly (<200ms)
53. Verify group parentheses appear correctly
54. Create 5 more groups (50 conditions total grouped)
55. Verify application remains responsive
56. Verify SQL generation still works quickly

**Part 7: Responsiveness Under Load**
57. With 100+ conditions and multiple groups
58. Perform rapid interactions:
   - Add condition
   - Delete condition
   - Modify value
   - Select checkbox
   - Scroll table
59. Verify UI remains responsive throughout
60. Verify no freezing or long delays
61. Verify all interactions complete successfully

### Expected Results
- ✅ **FPS remains ≥30** - Frame rate stays above 30 FPS during all operations
- ✅ **Scrolling smooth** - Scrolling through 100+ conditions is smooth (no stuttering)
- ✅ **Click response <100ms** - Click interactions respond immediately
- ✅ **Typing lag <50ms** - Typing in input fields has minimal lag
- ✅ **Copy operation <200ms** - Copy operation completes quickly
- ✅ **SQL generation <500ms** - SQL generation completes in under 500ms
- ✅ **Memory stable** - Memory usage doesn't exceed 50MB increase for 100 conditions
- ✅ **No memory leaks** - Memory is released after deletions (garbage collection works)
- ✅ **Grouping <200ms** - Grouping operations complete quickly
- ✅ **UI remains responsive** - Application stays responsive under heavy load
- ✅ **No freezing** - No UI freezing or long delays
- ✅ **All interactions work** - All features work correctly with 100+ conditions

### Performance Metrics to Document

| Metric | Target | Actual | Status |
|--------|--------|--------|--------|
| FPS (during scroll) | ≥30 FPS | _____ | [ ] PASS [ ] FAIL |
| Click Response Time | <100ms | _____ | [ ] PASS [ ] FAIL |
| Typing Latency (per character) | <50ms | _____ | [ ] PASS [ ] FAIL |
| Typing Latency (100+ conditions) | <50ms | _____ | [ ] PASS [ ] FAIL |
| Typing Latency (200+ conditions) | <100ms | _____ | [ ] PASS [ ] FAIL |
| SQL Generation Time | <500ms | _____ | [ ] PASS [ ] FAIL |
| Memory Increase (100 conditions) | <50MB | _____ | [ ] PASS [ ] FAIL |
| Scrolling Smoothness | Smooth | _____ | [ ] PASS [ ] FAIL |
| Rapid Typing (50+ chars) | No character loss | _____ | [ ] PASS [ ] FAIL |

### Actual Result
_To be filled by QA_

### Browser Used
_Chrome (Latest) - Required for Performance DevTools_

### Device Used
_Desktop (resolution) / Tablet (device/orientation)_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach screenshots showing:_
- _Performance recording results (FPS, timing)_
- _Memory snapshots comparison_
- _Browser DevTools Performance tab_

### Notes
_**CRITICAL: Performance must meet all targets.** Document actual metrics and compare against targets. If performance exceeds targets, document optimization recommendations. Test on both desktop and tablet to verify performance on different hardware._

---

## TC-099: Boundary Validation - Numeric, String Length, Multi-Chip Overflow

**Test Case ID:** TC-099  
**Test Case Name:** Boundary Validation - Numeric, String Length, Multi-Chip Overflow  
**Priority:** High  
**Test Type:** Input Validation  
**Device:** Desktop + Tablet  
**Browsers Required:** Chrome, Firefox, Edge

### Preconditions
- Query Builder application is open
- At least one condition row is available
- Ready to test various input types

### Test Steps
**Part 1: Numeric Boundary Validation & Precision**
1. Select an object with numeric column (e.g., "Products" → "Price")
2. Select numeric operator (e.g., ">", ">=", "<", "<=", "=", "between")
3. Enter value: -2147483648 (minimum integer)
4. Verify value is accepted
5. Enter value: 2147483647 (maximum integer)
6. Verify value is accepted
7. Enter value: -2147483649 (below minimum)
8. Verify error message appears or value is clamped
9. Enter value: 2147483648 (above maximum)
10. Verify error message appears or value is clamped
11. Enter value: 0
12. Verify value is accepted
13. Enter value: -1
14. Verify value is accepted
15. Enter decimal value: 123.456
16. Verify decimal precision is maintained
17. Enter decimal value: 0.000001
18. Verify small decimal values are accepted
19. Enter decimal value: 999999.999999
20. Verify large decimal values are accepted
21. Enter scientific notation: 1e6 (if supported)
22. Verify scientific notation is handled correctly
23. Enter value with many decimal places: 123.123456789012345
24. Verify precision is handled appropriately (truncated or rounded)
25. Enter non-numeric value (e.g., "abc")
26. Verify error message appears or input is prevented
27. Enter mixed value (e.g., "123abc")
28. Verify error message appears or input is prevented

**Part 2: String Length Boundary Validation & Null Coercion**
17. Select an object with text column (e.g., "Users" → "Email")
18. Select text operator (e.g., "contains", "=", "starts with")
19. Enter value with exactly 255 characters
20. Verify value is accepted
21. Attempt to type 256th character
22. Verify input stops at 255 characters
23. Verify error message: "Value too long. Maximum length is 255 characters."
24. Clear value field
25. Paste text with 300 characters
26. Verify text is truncated to 255 characters
27. Verify error message appears
28. Enter value with 1 character
29. Verify value is accepted
30. Enter value with 100 characters
31. Verify value is accepted
32. **Null/Undefined Coercion Testing:**
33. Enter null in text field (if possible via DevTools or special input)
34. Verify null is coerced to empty string or handled appropriately
35. Enter undefined value (if possible via DevTools)
36. Verify undefined is coerced to empty string or handled appropriately
37. Leave text field empty
38. Verify empty string is accepted (but row incomplete)
39. Enter whitespace-only value: "   "
40. Verify whitespace is preserved or trimmed appropriately
41. Enter value: null (as string literal "null")
42. Verify string "null" is treated as text, not null value
43. Enter value: undefined (as string literal "undefined")
44. Verify string "undefined" is treated as text, not undefined value

**Part 3: Filter Name Length Boundary Validation & Truncation**
32. Navigate to filter name input field (footer)
33. Enter filter name with exactly 60 characters
34. Verify name is accepted
35. Attempt to type 61st character
36. Verify input stops at 60 characters (maxLength attribute prevents entry)
37. Verify no 61st character appears in input field
38. Verify error message: "Filter name is too long. Maximum length is 60 characters."
39. Clear filter name field
40. Paste filter name with 100 characters
41. Verify name is truncated to 60 characters automatically
42. Verify only first 60 characters remain in input field
43. Verify truncation happens immediately on paste (not on blur)
44. Verify truncated value is what gets saved (not original 100 chars)
45. Type 59 characters, then paste additional text
46. Verify total length stays at 60 characters after paste
47. Verify error message appears if manual entry exceeds 60: "Filter name is too long. Maximum length is 60 characters."
48. Attempt to save with filter name longer than 60 characters (if somehow entered)
49. Verify save is prevented or filter name is truncated to 60 characters
50. Enter filter name with 1 character
51. Verify name is accepted
52. Enter filter name with 30 characters
53. Verify name is accepted
54. Enter filter name with exactly 60 characters
55. Verify name is accepted and saved correctly
56. **Null/Undefined Coercion for Filter Name:**
57. Attempt to save with null filter name (if possible via DevTools)
58. Verify null is coerced to empty string and save is prevented
59. Attempt to save with undefined filter name (if possible via DevTools)
60. Verify undefined is coerced to empty string and save is prevented
61. Leave filter name empty
62. Verify save is prevented with appropriate error message

**Part 4: Multi-Chip Overflow Validation - Large Multi-Select Stress Test**
46. Select an object with multi-select column (e.g., "Tickets" → "Status")
47. Select operator "in" or "not in"
48. Open value dropdown (multi-select)
49. Select 50 items
50. Verify all 50 items appear as chips
51. Verify chips are visible and readable
52. Verify chips wrap to multiple lines if needed
53. Verify no performance degradation with 50 chips
54. Select 100 items
55. Verify all 100 items are selected
56. Verify chips display correctly (may scroll or wrap)
57. Verify UI remains responsive with 100 chips
58. Verify selected items count is accurate
59. Verify SQL generation includes all selected items
60. Select 500 items (if available)
61. Verify all 500 items are selected
62. Verify chips display/scroll correctly
63. Verify no UI freeze or lag
64. Verify dropdown remains usable
65. Select maximum allowed items (1000 for IN clause)
66. Verify all items are selected
67. Verify no overflow or UI breakage
68. Verify chips display/scroll correctly with 1000 items
69. Verify UI remains responsive
70. Verify SQL generation completes successfully
71. Attempt to select 1001st item
72. Verify selection is limited to 1000 items
73. Verify error message: "Selection limited to 1000 items for performance."
74. Verify error message is clear and visible
75. Test rapid selection/deselection of many items
76. Verify performance remains acceptable

**Part 5: IN Clause Overflow Validation**
64. With 1000 items selected in multi-select
65. Open Filter Preview (SQL Preview)
66. Verify SQL is generated correctly
67. Verify SQL contains all selected items (or truncated appropriately)
68. Verify SQL query length is within limits
69. Verify SQL generation completes successfully
70. Verify no performance degradation

**Part 6: Combined Boundary Testing**
71. Create condition with maximum string length (255 chars)
72. Create condition with maximum numeric value (2147483647)
73. Create condition with maximum multi-select items (1000)
74. Enter filter name with maximum length (60 chars)
75. Verify all validations work together
76. Attempt to save filter
77. Verify save validation checks all boundaries
78. Verify appropriate error messages appear for any violations

### Expected Results
- ✅ **Numeric min/max enforced** - Values clamped or error shown for out-of-range numbers
- ✅ **Numeric precision maintained** - Decimal values preserve precision appropriately
- ✅ **String length enforced** - Input stops at 255 characters with error message
- ✅ **Filter name length enforced** - Input stops at 60 characters (maxLength attribute)
- ✅ **Filter name truncation works** - Pasting text longer than 60 chars truncates to 60
- ✅ **Multi-select limit enforced** - Selection limited to 1000 items with error message
- ✅ **Error messages clear** - Error messages specify the limit and reason
- ✅ **Truncation works** - Pasting long text truncates appropriately
- ✅ **Null coercion works** - Null/undefined values coerced to empty string appropriately
- ✅ **Whitespace handling** - Whitespace-only values handled correctly
- ✅ **Chips display correctly** - Multi-select chips wrap/scroll appropriately
- ✅ **SQL generation works** - SQL generates correctly with boundary values
- ✅ **Combined validations work** - All boundary validations work together
- ✅ **Save validation checks boundaries** - Save operation validates all boundaries

### Boundary Limits to Verify

| Input Type | Maximum | Minimum | Precision | Error Message |
|------------|---------|---------|-----------|---------------|
| Numeric Value | 2147483647 | -2147483648 | Decimal supported | "Value out of range" |
| String Value | 255 characters | 1 character | N/A | "Value too long. Maximum length is 255 characters." |
| Filter Name | 60 characters | 1 character | Truncated on paste | "Filter name is too long. Maximum length is 60 characters." |
| Multi-Select Items | 1000 items | 1 item | N/A | "Selection limited to 1000 items for performance." |
| Null/Undefined | Coerced to empty string | N/A | N/A | Row incomplete or save prevented |

### Actual Result
_To be filled by QA_

### Browser Used
_Chrome / Firefox / Edge_

### Device Used
_Desktop (resolution) / Tablet (device/orientation)_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach screenshots showing:_
- _Numeric boundary error messages_
- _String length limit error message_
- _Filter name length limit error message_
- _Multi-select overflow with many chips_
- _IN clause limit error message_

### Notes
_Verify all boundary limits are enforced consistently. Test edge cases like exactly at the limit, one over the limit, and significantly over the limit. Document any inconsistencies in boundary validation._

---

## TC-100: Visual Regression Testing - Screenshot Comparison

**Test Case ID:** TC-100  
**Test Case Name:** Visual Regression Testing  
**Priority:** Medium  
**Test Type:** Visual QA  
**Device:** Desktop + Tablet  
**Browsers Required:** Chrome (primary), Firefox, Edge

### Preconditions
- Application is loaded
- Baseline screenshots available (from previous version or initial release)
- Screenshot comparison tool available (manual or automated)
- Consistent browser zoom level (100%)
- Consistent screen resolution (1920×1080 for desktop)

### Test Steps
**Part 1: Main Application Layout - Snapshot Comparison**
1. Open application at baseline state (default conditions)
2. Take screenshot of full application (main layout)
3. Use screenshot comparison tool (Percy, Chromatic, BackstopJS, or manual comparison)
4. Compare with baseline screenshot pixel-by-pixel
5. Verify:
   - Header/ActionBar layout matches (position, size, spacing)
   - Conditions table layout matches (columns, rows, spacing)
   - Footer layout matches (input fields, buttons, spacing)
   - Overall spacing and alignment matches
   - Colors match baseline
   - Fonts match baseline
6. Document any visual differences (even minor ones)
7. Categorize differences:
   - Intentional (approved design changes)
   - Regression (unintended changes)
   - Browser-specific (acceptable differences)
8. Calculate visual diff percentage (if using automated tool)
9. Set threshold for acceptable differences (e.g., <1% diff acceptable)

**Part 2: Component Visual Verification**
6. Take screenshot of ActionBar section
7. Compare with baseline ActionBar screenshot
8. Verify button sizes, spacing, colors match
9. Take screenshot of Conditions Table
10. Compare with baseline table screenshot
11. Verify table columns, rows, spacing match
12. Take screenshot of Footer section
13. Compare with baseline footer screenshot
14. Verify input fields, buttons, spacing match

**Part 3: Interactive State Screenshots**
15. Hover over "Add Condition" button
16. Take screenshot of hover state
17. Compare with baseline hover state screenshot
18. Verify hover styling matches
19. Click checkbox on a condition row
20. Take screenshot of selected state
21. Compare with baseline selected state screenshot
22. Verify selection styling matches
23. Open Filter Preview popover
24. Take screenshot of popover
25. Compare with baseline popover screenshot
26. Verify popover styling matches

**Part 4: Error State Screenshots**
27. Trigger an error (e.g., try to save with empty filter name)
28. Take screenshot of error message
29. Compare with baseline error message screenshot
30. Verify error styling matches
31. Verify error message positioning matches

**Part 5: CSS Drift Verification - Layout-Drift Detection**
32. Inspect key components in browser DevTools
33. Verify CSS properties match baseline:
   - Colors (background, text, borders) - exact RGB/HEX values
   - Font sizes and families - exact pixel values
   - Spacing (padding, margin) - exact pixel values
   - Border radius - exact pixel values
   - Box shadows - exact shadow values
   - Width/Height - exact pixel values
   - Display properties (flex, grid, block)
   - Position properties (relative, absolute, fixed)
34. Document any CSS property changes (even minor)
35. Verify Material UI theme colors match baseline
36. Verify custom styling matches baseline
37. Check for CSS drift in:
   - Component positioning (has anything shifted?)
   - Component sizing (has anything grown/shrunk?)
   - Spacing changes (has padding/margin changed?)
   - Layout shifts (has anything moved unexpectedly?)
38. Use browser DevTools Layout Shift visualization
39. Verify no unexpected layout shifts occur
40. Test CSS changes across different viewport sizes
41. Verify responsive breakpoints haven't shifted
42. Document any layout drift issues

**Part 6: Responsive Layout Verification**
37. Resize browser to tablet width (768px)
38. Take screenshot of tablet layout
39. Compare with baseline tablet layout screenshot
40. Verify responsive breakpoints work correctly
41. Verify layout adapts appropriately
42. Resize browser to desktop width (1920px)
43. Take screenshot of desktop layout
44. Compare with baseline desktop layout screenshot
45. Verify layout returns to desktop layout

**Part 7: Cross-Browser Visual Comparison**
46. Take screenshots in Chrome (baseline browser)
47. Take same screenshots in Firefox
48. Compare Chrome vs Firefox screenshots pixel-by-pixel
49. Document any browser-specific visual differences:
   - Font rendering differences
   - Color rendering differences
   - Layout differences
   - Shadow/blur differences
50. Take screenshots in Edge
51. Compare Edge vs Chrome screenshots pixel-by-pixel
52. Document any browser-specific visual differences
53. Take screenshots in Safari (if Mac available)
54. Compare Safari vs Chrome screenshots
55. Document any Safari-specific differences
56. Categorize differences:
   - Acceptable (browser rendering differences)
   - Unacceptable (actual bugs that need fixing)
57. Set visual diff threshold for cross-browser (e.g., <2% acceptable)
58. Document any critical visual regressions that need immediate fixing

### Expected Results
- ✅ **Layout matches baseline** - Main application layout matches baseline screenshot (pixel-perfect or <1% diff)
- ✅ **Component styling matches** - All components match baseline styling exactly
- ✅ **Interactive states match** - Hover, selected, focused states match baseline
- ✅ **Error states match** - Error messages match baseline styling
- ✅ **CSS properties match** - Key CSS properties match baseline values exactly
- ✅ **No layout drift** - No unexpected positioning or sizing changes
- ✅ **No layout shifts** - No unexpected layout shifts detected
- ✅ **Responsive layout matches** - Tablet and desktop layouts match baseline
- ✅ **Cross-browser consistency** - Visual appearance consistent across browsers (<2% diff acceptable)
- ✅ **No unintended changes** - No unexpected visual regressions
- ✅ **Theme colors match** - Material UI theme colors match baseline exactly
- ✅ **Spacing consistent** - Padding, margins, spacing match baseline exactly
- ✅ **Visual diff within threshold** - Automated comparison shows <1% difference (or acceptable threshold)

### Visual Comparison Checklist

| Component | Baseline Match | Visual Differences | Status |
|-----------|---------------|-------------------|--------|
| ActionBar | [ ] Match | _____ | [ ] PASS [ ] FAIL |
| Conditions Table | [ ] Match | _____ | [ ] PASS [ ] FAIL |
| Footer | [ ] Match | _____ | [ ] PASS [ ] FAIL |
| Buttons | [ ] Match | _____ | [ ] PASS [ ] FAIL |
| Input Fields | [ ] Match | _____ | [ ] PASS [ ] FAIL |
| Dropdowns | [ ] Match | _____ | [ ] PASS [ ] FAIL |
| Popovers | [ ] Match | _____ | [ ] PASS [ ] FAIL |
| Error Messages | [ ] Match | _____ | [ ] PASS [ ] FAIL |
| Hover States | [ ] Match | _____ | [ ] PASS [ ] FAIL |
| Selected States | [ ] Match | _____ | [ ] PASS [ ] FAIL |

### CSS Properties to Verify

| Property | Expected Value | Actual Value | Status |
|----------|---------------|--------------|--------|
| Primary Color | rgb(37, 99, 235) | _____ | [ ] PASS [ ] FAIL |
| Background Color | rgb(239, 246, 255) | _____ | [ ] PASS [ ] FAIL |
| Font Family | Roboto | _____ | [ ] PASS [ ] FAIL |
| Font Size (Body) | 14px | _____ | [ ] PASS [ ] FAIL |
| Border Radius | 4px | _____ | [ ] PASS [ ] FAIL |

### Actual Result
_To be filled by QA_

### Browser Used
_Chrome / Firefox / Edge_

### Device Used
_Desktop (1920×1080) / Tablet (resolution)_

### Status
- [ ] PASS
- [ ] FAIL
- [ ] BLOCKED
- [ ] NOT TESTED

### Screenshots
_Attach screenshots showing:_
- _Full application layout comparison_
- _Component-by-component comparison_
- _Interactive state comparisons_
- _Cross-browser comparisons_
- _Responsive layout comparisons_

### Notes
_**CRITICAL: Use automated screenshot comparison tools if available (e.g., Percy, Chromatic, BackstopJS, Applitools).** 

**Visual Regression Testing Best Practices:**
- Establish baseline screenshots before changes
- Run visual regression tests in CI/CD pipeline
- Set acceptable diff thresholds (typically <1% for layout, <2% for cross-browser)
- Review and approve intentional changes before updating baseline
- Document all visual differences, even minor ones
- Categorize differences as:
  - **Intentional** (approved design changes) - Update baseline
  - **Regression** (unintended changes) - Fix immediately
  - **Browser-Specific** (acceptable rendering differences) - Document and accept if <2%
- Update baseline screenshots after approved changes
- Track visual changes over time to detect gradual drift

**Layout-Drift Detection:**
- Use browser DevTools Layout Shift visualization
- Monitor Cumulative Layout Shift (CLS) score
- Verify no unexpected element repositioning
- Check for responsive breakpoint shifts
- Verify CSS property changes don't cause layout shifts

---

**Total Test Cases:** 100  
**Passed:** _____  
**Failed:** _____  
**Blocked:** _____  
**Not Tested:** _____  
**Browser-Specific:** _____

**Overall Status:** [ ] PASS [ ] FAIL [ ] PARTIAL

**Cross-Browser Status:** [ ] PASS [ ] FAIL [ ] PARTIAL  
**Cross-Device Status:** [ ] PASS [ ] FAIL [ ] PARTIAL

## Cross-Browser Test Matrix

### Browser Testing Results by Priority

| Browser | High Priority | Medium Priority | Low Priority | Overall Status |
|---------|--------------|----------------|--------------|----------------|
| Chrome | _____ / _____ | _____ / _____ | _____ / _____ | [ ] PASS [ ] FAIL |
| Firefox | _____ / _____ | _____ / _____ | _____ / _____ | [ ] PASS [ ] FAIL |
| Edge | _____ / _____ | _____ / _____ | _____ / _____ | [ ] PASS [ ] FAIL |
| Safari (iPad) | _____ / _____ | _____ / _____ | _____ / _____ | [ ] PASS [ ] FAIL |

**Format:** Passed / Total Test Cases

### Tablet Browser Testing Results

| Tablet Device | Browser | Test Cases Executed | Passed | Failed | Status |
|---------------|---------|---------------------|--------|--------|--------|
| iPad | Safari | _____ | _____ | _____ | [ ] PASS [ ] FAIL |
| Android Tablet | Chrome | _____ | _____ | _____ | [ ] PASS [ ] FAIL |
| Android Tablet | Edge | _____ | _____ | _____ | [ ] PASS [ ] FAIL |

### Safari iPad vs Chrome Desktop Comparison Table

| Test Category | Test Case ID | Safari iPad Result | Chrome Desktop Result | Difference | Status |
|---------------|--------------|-------------------|----------------------|------------|--------|
| **Touch Interactions** |
| Long-press on dropdowns | TC-097 | _____ | N/A | _____ | [ ] PASS [ ] FAIL |
| Dropdown scroll friction | TC-097 | _____ | _____ | _____ | [ ] PASS [ ] FAIL |
| Keyboard overlay handling | TC-071, TC-097 | _____ | N/A | _____ | [ ] PASS [ ] FAIL |
| Touch scrolling in groups | TC-073 | _____ | N/A | _____ | [ ] PASS [ ] FAIL |
| **Performance** |
| Typing latency (100+ conditions) | TC-098 | _____ ms | _____ ms | _____ ms | [ ] PASS [ ] FAIL |
| SQL generation time | TC-098 | _____ ms | _____ ms | _____ ms | [ ] PASS [ ] FAIL |
| Scrolling FPS | TC-098 | _____ FPS | _____ FPS | _____ FPS | [ ] PASS [ ] FAIL |
| **Layout & Visual** |
| Responsive layout | TC-082 | _____ | _____ | _____ | [ ] PASS [ ] FAIL |
| Visual regression | TC-100 | _____ | _____ | _____ | [ ] PASS [ ] FAIL |
| Orientation handling | TC-072 | _____ | N/A | _____ | [ ] PASS [ ] FAIL |
| **Functionality** |
| Boundary validation | TC-099 | _____ | _____ | _____ | [ ] PASS [ ] FAIL |
| Filter name truncation | TC-028, TC-099 | _____ | _____ | _____ | [ ] PASS [ ] FAIL |
| Multi-select overflow | TC-099 | _____ | _____ | _____ | [ ] PASS [ ] FAIL |
| **Accessibility** |
| Keyboard navigation | TC-035-045 | _____ | _____ | _____ | [ ] PASS [ ] FAIL |
| Screen reader support | TC-035-045 | _____ | _____ | _____ | [ ] PASS [ ] FAIL |

**Comparison Notes:**
- **Safari iPad-specific:** Touch gestures, virtual keyboard, orientation changes
- **Chrome Desktop-specific:** Mouse interactions, keyboard shortcuts, DevTools
- **Common:** Core functionality, validation, SQL generation
- **Expected Differences:** Touch vs mouse, virtual keyboard overlay, device-specific rendering

**Performance Comparison Thresholds:**
- Typing latency difference: <50ms acceptable
- SQL generation difference: <100ms acceptable
- FPS difference: <5 FPS acceptable

## Cross-Browser & Cross-Device Testing Summary

### Browser Testing Coverage

| Browser | Version Tested | Test Cases Executed | Passed | Failed | Notes |
|---------|---------------|---------------------|--------|--------|-------|
| Chrome | Latest | _____ | _____ | _____ | Primary browser |
| Firefox | Latest | _____ | _____ | _____ | High Priority only |
| Edge | Latest | _____ | _____ | _____ | High Priority only |
| Safari | Latest | _____ | _____ | _____ | If Mac available |

### Device Testing Coverage

| Device Type | Resolution | Test Cases Executed | Passed | Failed | Notes |
|------------|------------|---------------------|--------|--------|-------|
| Desktop | 1920×1080 | _____ | _____ | _____ | Primary resolution |
| Desktop | 1366×768 | _____ | _____ | _____ | Common laptop |
| Tablet | 768×1024 (Portrait) | _____ | _____ | _____ | iPad/Android |
| Tablet | 1024×768 (Landscape) | _____ | _____ | _____ | iPad/Android |

### Browser-Specific Issues Found

| Browser | Issue Description | Test Case ID | Severity | Status |
|---------|------------------|--------------|----------|--------|
| _____ | _____ | _____ | _____ | _____ |

### Device-Specific Issues Found

| Device | Issue Description | Test Case ID | Severity | Status |
|--------|------------------|--------------|----------|--------|
| _____ | _____ | _____ | _____ | _____ |

**Notes:**
_________________________________________________________________
_________________________________________________________________
_________________________________________________________________

---

**Document Version:** 1.5  
**Last Updated:** December 2024  
**Next Review:** After test execution

**Updates in Version 1.5:**
- **Enhanced TC-028:** Updated Filter Name Maximum Length Validation (corrected from 255 to 60 characters, added comprehensive testing steps)
- **Added TC-096:** Paste Workflow Visibility - UI Cue Verification (explicit checks for UI cues after copying, paste row visibility)
- **Added TC-097:** Tablet-Specific Touch Coverage:
  - Long-press interactions testing (dropdowns, buttons, checkboxes)
  - Dropdown scrolling with friction testing (momentum scrolling, scroll deceleration, rapid scrolling)
  - Comprehensive soft-keyboard overlay testing (input visibility, Save/Run button accessibility, viewport scrolling, table scrolling with keyboard open)
- **Added TC-098:** Performance Stress Test - Many Conditions:
  - Stress testing with 100+ conditions (FPS monitoring, rendering time, memory usage)
  - Extended testing with 150+ and 200+ conditions
  - Comprehensive performance metrics documentation
- **Added TC-099:** Boundary Validation - Numeric, String Length, Multi-Chip Overflow:
  - Large multi-select stress test (50, 100, 500, 1000 items with performance checks)
  - Numeric boundary validation (min/max integer limits: -2147483648 to 2147483647)
  - String length limits (255 characters for text values)
  - Filter name limits (60 characters)
- **Added TC-100:** Visual Regression Testing - Screenshot Comparison:
  - Snapshot comparison with pixel-by-pixel verification
  - Layout-drift detection (CSS property verification, Cumulative Layout Shift monitoring)
  - Cross-browser visual comparison with diff thresholds (<1% layout, <2% cross-browser)
  - CI/CD pipeline integration guidance (Percy, Chromatic, BackstopJS, Applitools)
- **Added Cross-Browser Test Matrix:** Pass/fail comparison tables for Chrome, Firefox, Edge, Safari iPad
- **Enhanced tablet browser testing:** Safari iPad, Chrome Android requirements with detailed test steps
- **Added performance metrics tables:** Documentation format for performance results (FPS, timing, memory)
- **Added visual regression checklist:** Component-by-component comparison tracking with status tracking

**Updates in Version 1.4:**
- Added comprehensive Cross-Browser Testing section
- Added Cross-Device Testing requirements
- Added Browser/Device Testing Matrix
- Added Browser-Specific and Device-Specific issue tracking
- Updated Test Execution Guidelines with browser/device requirements
- Updated Test Case Format to include browser/device documentation

**Updates in Version 1.3:**
- Added TC-093: Text Field Value Length Limit (255 characters)
- Added TC-094: Filter Name Length Limit (60 characters)
- Added TC-095: Paste Row Auto-Scroll Visibility

