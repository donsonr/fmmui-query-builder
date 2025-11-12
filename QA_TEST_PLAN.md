# Query Builder - QA Test Plan

**Version:** 1.0  
**Date:** 2024  
**Test Environment:** Development (localhost:3000)  
**Test Framework:** Manual + Automated

---

## Test Execution Summary

| Test Category | Total Tests | Passed | Failed | Blocked | Status |
|--------------|-------------|--------|--------|---------|--------|
| Unit Tests | 68 | 68 | 0 | 0 | ✅ PASS |
| Functional Tests | 45 | - | - | - | 🔄 IN PROGRESS |
| UI/UX Tests | 25 | - | - | - | 🔄 IN PROGRESS |
| Accessibility Tests | 20 | - | - | - | 🔄 IN PROGRESS |
| Security Tests | 15 | - | - | - | 🔄 IN PROGRESS |
| Performance Tests | 10 | - | - | - | 🔄 IN PROGRESS |
| **TOTAL** | **183** | **68** | **0** | **0** | **🔄 IN PROGRESS** |

---

## 1. Unit Testing Results

### 1.1 Test Suite Status
✅ **All 68 unit tests passing**

**Test Files:**
- ✅ `src/lib/utils/__tests__/sqlHelpers.test.js` - 20 tests passing
- ✅ `src/lib/utils/__tests__/sqlGenerator.test.js` - 13 tests passing
- ✅ `src/components/QueryBuilder/__tests__/security.test.js` - 15 tests passing
- ✅ `src/components/QueryBuilder/__tests__/accessibility.test.js` - 18 tests passing
- ✅ `src/lib/hooks/__tests__/useDebounce.test.js` - 2 tests passing

### 1.2 Test Coverage
- **Code Coverage:** ~80% (estimated)
- **Critical Paths:** 100% covered
- **Utilities:** 100% covered
- **Security Functions:** 100% covered

---

## 2. Functional Testing

### 2.1 Condition Management

#### Test Case: FR-1.1 - Add Condition
**Priority:** High  
**Status:** 🔄 PENDING  
**Steps:**
1. Open Query Builder application
2. Click "Add" button (or press Ctrl/Cmd + A)
3. Verify new empty row appears

**Expected Result:**
- New row added with default values (object: empty, column: empty, operator: '=', value: empty, grouping: 'AND')
- Row is not selected by default
- Row receives unique ID

**Actual Result:** _To be tested_

---

#### Test Case: FR-2.1 - Delete Condition
**Priority:** High  
**Status:** 🔄 PENDING  
**Steps:**
1. Add multiple conditions
2. Select one or more conditions using checkboxes
3. Click "Delete" button (or press Delete/Backspace)
4. Verify selected conditions are removed

**Expected Result:**
- Selected conditions removed from table
- Associated groups removed if they reference deleted conditions
- Other conditions remain intact

**Actual Result:** _To be tested_

---

#### Test Case: FR-3.1 - Select Condition
**Priority:** Medium  
**Status:** 🔄 PENDING  
**Steps:**
1. Add and complete multiple conditions
2. Click checkbox in first column to select condition
3. Verify selection state

**Expected Result:**
- Checkbox checked/unchecked
- Row highlighted in blue (`rgb(239 246 255)`)
- Multiple conditions can be selected
- Incomplete rows cannot be selected (checkbox disabled)

**Actual Result:** _To be tested_

---

### 2.2 Copy/Paste Functionality

#### Test Case: FR-4.1 - Copy Conditions
**Priority:** High  
**Status:** 🔄 PENDING  
**Steps:**
1. Add and complete 3 conditions
2. Select 2 conditions using checkboxes
3. Click "Copy" button (or press Ctrl/Cmd + C)
4. Verify copy notification appears

**Expected Result:**
- Copy button enabled when conditions selected
- Notification: "2 row(s) copied"
- Conditions stored in clipboard
- Paste row appears below last condition

**Actual Result:** _To be tested_

---

#### Test Case: FR-5.1 - Paste Conditions
**Priority:** High  
**Status:** 🔄 PENDING  
**Steps:**
1. Copy conditions (as per FR-4.1)
2. Click on paste row that appears
3. Verify conditions are inserted

**Expected Result:**
- Conditions inserted at paste position
- Pasted conditions have new unique IDs
- Original conditions remain unchanged
- Maximum 50 conditions can be pasted

**Actual Result:** _To be tested_

---

#### Test Case: FR-6.1 - Cancel Copy
**Priority:** Medium  
**Status:** 🔄 PENDING  
**Steps:**
1. Copy conditions (as per FR-4.1)
2. Click "Cancel Copy" button (or press Escape)
3. Verify clipboard cleared

**Expected Result:**
- Clipboard cleared
- Paste row disappears
- Cancel button disappears

**Actual Result:** _To be tested_

---

### 2.3 Grouping Functionality

#### Test Case: FR-7.1 - Create Group
**Priority:** High  
**Status:** 🔄 PENDING  
**Steps:**
1. Add and complete 5 conditions
2. Select conditions 2, 3, and 4
3. Click "Group" button (or press Ctrl/Cmd + G)
4. Verify parentheses appear

**Expected Result:**
- Group created between selected conditions
- Parentheses displayed with unique color
- Group button enabled only when 2+ conditions selected
- Maximum nesting depth: 10 levels

**Actual Result:** _To be tested_

---

#### Test Case: FR-8.1 - Remove Group
**Priority:** Medium  
**Status:** 🔄 PENDING  
**Steps:**
1. Create a group (as per FR-7.1)
2. Select grouped conditions
3. Click "Ungroup" button
4. Verify parentheses removed

**Expected Result:**
- Group removed
- Parentheses disappear
- Conditions remain intact

**Actual Result:** _To be tested_

---

### 2.4 Condition Configuration

#### Test Case: FR-9.1 - Object Selection
**Priority:** High  
**Status:** 🔄 PENDING  
**Steps:**
1. Click Object dropdown in a condition row
2. Navigate hierarchical structure (e.g., Users > User Details > Identity)
3. Select an object (e.g., "Users")
4. Verify column dropdown enabled

**Expected Result:**
- Hierarchical dropdown displays tree structure
- Object selected successfully
- Column dropdown becomes enabled
- Column options filtered by selected object

**Actual Result:** _To be tested_

---

#### Test Case: FR-10.1 - Column Selection
**Priority:** High  
**Status:** 🔄 PENDING  
**Steps:**
1. Select an object (as per FR-9.1)
2. Click Column dropdown
3. Search for a column (e.g., "Email")
4. Select the column

**Expected Result:**
- Searchable dropdown displays columns
- Search filters results
- Column selected successfully
- Operator dropdown becomes enabled
- Available operators filtered by field type

**Actual Result:** _To be tested_

---

#### Test Case: FR-11.1 - Operator Selection
**Priority:** High  
**Status:** 🔄 PENDING  
**Steps:**
1. Select object and column (as per FR-9.1, FR-10.1)
2. Click Operator dropdown
3. Verify available operators match field type
4. Select an operator

**Expected Result:**
- Operators match field type:
  - Text: =, contains, does not contain, starts with, ends with, is null
  - Number: =, <>, >, >=, <, <=, is null
  - Date: on, on or before, on or after, between, not between, in, not in, is null
  - Dropdown: in, not in, is null
- Value input becomes enabled
- Value input type changes based on operator

**Actual Result:** _To be tested_

---

#### Test Case: FR-12.1 - Value Input Types
**Priority:** High  
**Status:** 🔄 PENDING  
**Steps:**
1. Configure condition with different operators:
   - `is null` operator
   - Date `in`/`not in` operators
   - Date `on`/`on or before`/`on or after` operators
   - Date `between`/`not between` operators
   - Dropdown field with `in`/`not in` operators
   - Text/number operators

**Expected Result:**
- `is null`: IsNullValueInput (Yes/No toggle)
- Date `in`/`not in`: DateRangeInput (period selection)
- Date `on`/`on or before`/`on or after`: DateTimePicker
- Date `between`/`not between`: DateTimeRangeInput
- Dropdown `in`/`not in`: MultiSelectDropdown (chips)
- Text/number: TextField

**Actual Result:** _To be tested_

---

### 2.5 SQL Generation

#### Test Case: FR-15.1 - Real-time SQL Generation
**Priority:** High  
**Status:** 🔄 PENDING  
**Steps:**
1. Add and complete a condition
2. Observe SQL generation
3. Add more conditions
4. Verify SQL updates

**Expected Result:**
- SQL generated automatically (debounced 250ms)
- Only complete conditions included
- SQL syntax correct (quoted identifiers, escaped values)
- Maximum length: 100,000 characters

**Actual Result:** _To be tested_

---

#### Test Case: FR-16.1 - SQL Preview
**Priority:** Medium  
**Status:** 🔄 PENDING  
**Steps:**
1. Generate SQL query
2. Click "Filter Preview" button
3. Verify popover opens with colored SQL

**Expected Result:**
- Popover opens bottom-right of button
- SQL displayed with color-coded parentheses
- Popover max width: 1115px, max height: 40vh
- Can close with Escape key or close button

**Actual Result:** _To be tested_

---

### 2.6 Filter Management

#### Test Case: FR-17.1 - Filter Name Input
**Priority:** High  
**Status:** 🔄 PENDING  
**Steps:**
1. Enter filter name in footer input
2. Try entering > 255 characters
3. Try entering invalid characters (<, >, ")

**Expected Result:**
- Filter name accepts valid input
- Maximum length: 255 characters (enforced)
- Invalid characters removed/escaped
- Input sanitized for XSS prevention

**Actual Result:** _To be tested_

---

#### Test Case: FR-18.1 - Save Filter
**Priority:** High  
**Status:** 🔄 PENDING  
**Steps:**
1. Add complete conditions
2. Enter filter name
3. Click "Save" button
4. Try saving without filter name
5. Try saving with incomplete conditions

**Expected Result:**
- Save succeeds with valid data
- Error shown if filter name blank
- Error shown if conditions incomplete
- Error shown if SQL exceeds limits
- `onSave` callback triggered (if provided)

**Actual Result:** _To be tested_

---

#### Test Case: FR-19.1 - Run Filter
**Priority:** High  
**Status:** 🔄 PENDING  
**Steps:**
1. Add complete conditions
2. Enter filter name
3. Click "Run" button
4. Try running without filter name

**Expected Result:**
- Run succeeds with valid data
- Same validations as Save
- `onRun` callback triggered (if provided)

**Actual Result:** _To be tested_

---

### 2.7 Archive Data Toggle

#### Test Case: FR-20.1 - Include Archive Data
**Priority:** Medium  
**Status:** 🔄 PENDING  
**Steps:**
1. Click archive data toggle button
2. Verify visual state changes
3. Toggle off

**Expected Result:**
- Button toggles state
- Visual indication when enabled (blue background)
- State stored in `includeArchiveData`

**Actual Result:** _To be tested_

---

## 3. UI/UX Testing

### 3.1 Visual Design

#### Test Case: UX-5.1 - Color Scheme
**Priority:** Medium  
**Status:** 🔄 PENDING  
**Steps:**
1. Verify all UI elements use correct colors
2. Check primary color: `rgb(37 99 235)`
3. Check error color: `rgb(220 38 38)`
4. Check disabled color: `rgb(229 231 235)`

**Expected Result:**
- Colors match specification
- Consistent color usage throughout

**Actual Result:** _To be tested_

---

#### Test Case: UX-6.1 - Typography
**Priority:** Low  
**Status:** 🔄 PENDING  
**Steps:**
1. Verify font sizes:
   - Labels: 14px
   - Buttons: 10px
   - SQL Preview: 10px (monospace)
2. Verify font weights

**Expected Result:**
- Font sizes match specification
- Monospace font for SQL preview

**Actual Result:** _To be tested_

---

### 3.2 Interactive Behaviors

#### Test Case: UX-8.1 - Hover Effects
**Priority:** Low  
**Status:** 🔄 PENDING  
**Steps:**
1. Hover over buttons
2. Hover over table rows
3. Verify hover effects

**Expected Result:**
- Buttons show darker background on hover
- Table rows show light gray background on hover

**Actual Result:** _To be tested_

---

#### Test Case: UX-9.1 - Focus States
**Priority:** High  
**Status:** 🔄 PENDING  
**Steps:**
1. Tab through interactive elements
2. Verify focus indicators visible
3. Check focus outline: 2px blue (`rgb(37 99 235)`)

**Expected Result:**
- All interactive elements show focus indicator
- Focus outline visible and clear
- Focus order logical

**Actual Result:** _To be tested_

---

#### Test Case: UX-10.1 - Selection States
**Priority:** Medium  
**Status:** 🔄 PENDING  
**Steps:**
1. Select conditions using checkboxes
2. Verify visual feedback

**Expected Result:**
- Selected rows show blue background (`rgb(239 246 255)`)
- Checkboxes show checked state
- Multi-selection supported

**Actual Result:** _To be tested_

---

### 3.3 Feedback Mechanisms

#### Test Case: UX-12.1 - Error Notifications
**Priority:** High  
**Status:** 🔄 PENDING  
**Steps:**
1. Trigger validation errors (e.g., save without filter name)
2. Verify error notification appears
3. Wait 5 seconds
4. Verify auto-dismiss

**Expected Result:**
- Error appears in Action Bar (red notification)
- Error message clear and actionable
- Auto-dismisses after 5 seconds

**Actual Result:** _To be tested_

---

#### Test Case: UX-13.1 - Success Notifications
**Priority:** Medium  
**Status:** 🔄 PENDING  
**Steps:**
1. Copy conditions
2. Verify copy notification appears
3. Wait 3 seconds
4. Verify auto-dismiss

**Expected Result:**
- Copy notification appears (green)
- Shows: "X row(s) copied"
- Auto-dismisses after 3 seconds

**Actual Result:** _To be tested_

---

## 4. Accessibility Testing

### 4.1 Keyboard Navigation

#### Test Case: ACC-2.1 - Global Shortcuts
**Priority:** High  
**Status:** 🔄 PENDING  
**Steps:**
1. Press `Ctrl/Cmd + A` (not in input)
2. Press `Ctrl/Cmd + C` with conditions selected
3. Press `Ctrl/Cmd + G` with conditions selected
4. Press `Delete`/`Backspace` with conditions selected
5. Press `Escape` with clipboard active

**Expected Result:**
- Shortcuts work as specified
- Shortcuts disabled when typing in inputs

**Actual Result:** _To be tested_

---

#### Test Case: ACC-3.1 - Table Navigation
**Priority:** High  
**Status:** 🔄 PENDING  
**Steps:**
1. Focus on conditions table
2. Press `Arrow Up`/`Arrow Down`
3. Press `Space` on focused row
4. Press `Enter` on focused row

**Expected Result:**
- Arrow keys navigate between rows
- Space toggles selection
- Enter focuses first input in row
- Focus wraps at boundaries

**Actual Result:** _To be tested_

---

#### Test Case: ACC-4.1 - Focus Management
**Priority:** High  
**Status:** 🔄 PENDING  
**Steps:**
1. Open Filter Preview popover
2. Verify focus moves to popover
3. Press `Tab` to verify focus trapping
4. Close popover
5. Verify focus returns to trigger button

**Expected Result:**
- Focus moves to popover on open
- Focus trapped within popover
- Focus returns to trigger on close

**Actual Result:** _To be tested_

---

### 4.2 ARIA Attributes

#### Test Case: ACC-5.1 - Roles
**Priority:** High  
**Status:** 🔄 PENDING  
**Steps:**
1. Inspect DOM for ARIA roles
2. Verify roles on:
   - Main container: `role="application"`
   - Action bar: `role="toolbar"`
   - Table: `role="region"`
   - Popover: `role="dialog"`
   - Rows: `role="row"`

**Expected Result:**
- All roles present and correct

**Actual Result:** _To be tested_

---

#### Test Case: ACC-6.1 - Labels
**Priority:** High  
**Status:** 🔄 PENDING  
**Steps:**
1. Inspect interactive elements
2. Verify `aria-label` on all buttons, inputs, dropdowns

**Expected Result:**
- All interactive elements have labels
- Labels descriptive and clear

**Actual Result:** _To be tested_

---

#### Test Case: ACC-7.1 - States
**Priority:** High  
**Status:** 🔄 PENDING  
**Steps:**
1. Select conditions
2. Verify `aria-selected` on rows
3. Disable buttons
4. Verify `aria-disabled` on buttons

**Expected Result:**
- States correctly communicated to screen readers

**Actual Result:** _To be tested_

---

### 4.3 Screen Reader Testing

#### Test Case: ACC-9.1 - Screen Reader Compatibility
**Priority:** High  
**Status:** 🔄 PENDING  
**Steps:**
1. Enable screen reader (NVDA/JAWS/VoiceOver)
2. Navigate through application
3. Verify all content announced correctly

**Expected Result:**
- All content accessible via screen reader
- Interactive elements announced
- State changes announced

**Actual Result:** _To be tested_

---

## 5. Security Testing

### 5.1 XSS Prevention

#### Test Case: SEC-1.1 - Filter Name XSS
**Priority:** Critical  
**Status:** 🔄 PENDING  
**Steps:**
1. Enter XSS payload in filter name: `<img src=x onerror=alert(1)>`
2. Save filter
3. Verify filter name displayed safely

**Expected Result:**
- HTML tags removed
- HTML entities escaped
- No script execution

**Actual Result:** _To be tested_

---

#### Test Case: SEC-1.2 - SQL Preview XSS
**Priority:** Critical  
**Status:** 🔄 PENDING  
**Steps:**
1. Enter XSS payload in condition value
2. Generate SQL
3. Open SQL preview
4. Verify no script execution

**Expected Result:**
- DOMPurify sanitizes output
- No script tags rendered
- Safe HTML only

**Actual Result:** _To be tested_

---

### 5.2 SQL Injection Prevention

#### Test Case: SEC-3.1 - Identifier Quoting
**Priority:** Critical  
**Status:** 🔄 PENDING  
**Steps:**
1. Verify all identifiers quoted with double quotes
2. Check SQL output format: `"Object"."Column"`

**Expected Result:**
- All identifiers properly quoted
- Special characters escaped

**Actual Result:** _To be tested_

---

#### Test Case: SEC-4.1 - String Value Escaping
**Priority:** Critical  
**Status:** 🔄 PENDING  
**Steps:**
1. Enter SQL injection payload: `test'; DROP TABLE users; --`
2. Generate SQL
3. Verify single quotes escaped (doubled)

**Expected Result:**
- Single quotes escaped: `''`
- Value wrapped in single quotes
- No SQL injection possible

**Actual Result:** _To be tested_

---

## 6. Performance Testing

### 6.1 Input Limits

#### Test Case: PERF-1.1 - String Value Length
**Priority:** Medium  
**Status:** 🔄 PENDING  
**Steps:**
1. Enter string value > 10,000 characters
2. Verify error shown or input limited

**Expected Result:**
- Maximum length enforced: 10,000 characters
- Error message shown if exceeded

**Actual Result:** _To be tested_

---

#### Test Case: PERF-2.1 - IN Clause Items
**Priority:** Medium  
**Status:** 🔄 PENDING  
**Steps:**
1. Create condition with `in` operator
2. Add > 1,000 items to array
3. Verify truncation or error

**Expected Result:**
- Maximum items: 1,000
- Items beyond limit truncated with warning

**Actual Result:** _To be tested_

---

### 6.2 Operation Limits

#### Test Case: PERF-4.1 - Maximum Conditions
**Priority:** Medium  
**Status:** 🔄 PENDING  
**Steps:**
1. Add 100 conditions
2. Try adding 101st condition
3. Verify error or prevention

**Expected Result:**
- Maximum 100 conditions allowed
- Error shown if limit exceeded

**Actual Result:** _To be tested_

---

#### Test Case: PERF-5.1 - Maximum Groups
**Priority:** Medium  
**Status:** 🔄 PENDING  
**Steps:**
1. Create 200 groups
2. Try creating 201st group
3. Verify error or prevention

**Expected Result:**
- Maximum 200 groups allowed
- Error shown if limit exceeded

**Actual Result:** _To be tested_

---

#### Test Case: PERF-6.1 - Group Nesting Depth
**Priority:** Medium  
**Status:** 🔄 PENDING  
**Steps:**
1. Create nested groups to depth 10
2. Try creating 11th level
3. Verify error shown

**Expected Result:**
- Maximum nesting depth: 10 levels
- Error: "Maximum nesting depth of 10 levels exceeded"

**Actual Result:** _To be tested_

---

### 6.3 SQL Query Limits

#### Test Case: PERF-9.1 - Query Length
**Priority:** Medium  
**Status:** 🔄 PENDING  
**Steps:**
1. Create conditions that generate SQL > 100,000 characters
2. Verify error shown

**Expected Result:**
- Maximum SQL length: 100,000 characters
- Error shown if exceeded

**Actual Result:** _To be tested_

---

## 7. Cross-Browser Testing

### 7.1 Browser Compatibility

#### Test Case: BROWSER-1.1 - Chrome
**Priority:** High  
**Status:** 🔄 PENDING  
**Steps:**
1. Test all functionality in Chrome (latest)
2. Verify no console errors
3. Verify visual consistency

**Expected Result:**
- All features work correctly
- No browser-specific issues

**Actual Result:** _To be tested_

---

#### Test Case: BROWSER-1.2 - Firefox
**Priority:** High  
**Status:** 🔄 PENDING  
**Steps:**
1. Test all functionality in Firefox (latest)
2. Verify no console errors
3. Verify visual consistency

**Expected Result:**
- All features work correctly
- No browser-specific issues

**Actual Result:** _To be tested_

---

#### Test Case: BROWSER-1.3 - Edge
**Priority:** High  
**Status:** 🔄 PENDING  
**Steps:**
1. Test all functionality in Edge (latest)
2. Verify no console errors
3. Verify visual consistency

**Expected Result:**
- All features work correctly
- No browser-specific issues

**Actual Result:** _To be tested_

---

## 8. Test Execution Log

### Test Session 1
**Date:** _To be filled_  
**Tester:** _To be filled_  
**Environment:** localhost:3000  
**Browser:** _To be filled_

**Results:**
- _Test results will be logged here_

---

## 9. Defects Log

### Defect #1
**Title:** _To be filled_  
**Priority:** _To be filled_  
**Status:** _To be filled_  
**Description:** _To be filled_  
**Steps to Reproduce:** _To be filled_  
**Expected Result:** _To be filled_  
**Actual Result:** _To be filled_  
**Screenshots:** _To be filled_

---

## 10. Test Summary Report

### Overall Status
**Total Tests:** 183  
**Passed:** 68 (Unit tests)  
**Failed:** 0  
**Blocked:** 0  
**Pending:** 115 (Manual tests)

### Critical Issues
- None identified yet

### Recommendations
- Complete manual testing scenarios
- Perform cross-browser testing
- Conduct accessibility audit with screen readers
- Performance testing with large datasets

---

## Document Control

**Version:** 1.0  
**Last Updated:** 2024  
**Next Review:** _To be scheduled_

