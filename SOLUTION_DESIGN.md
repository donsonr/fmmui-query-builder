# Solution Design: Query Builder Component - Detailed Behavior Specification

## Overview
This document specifies the detailed behavior for every interactive element, state, and visual feedback mechanism in the Material UI Query Builder application.

---

## 1. Action Bar Buttons

### 1.1 Include Archive Data Button (StorageRoundedIcon)

**States:**
- **Default (Inactive)**: 
  - Background: `rgb(219 234 254)` (blue-100)
  - Icon Color: `rgb(37 99 235)` (blue-600)
  - Cursor: `pointer`
  - Tooltip: "Include Archive Data"

- **Active**:
  - Background: `rgb(37 99 235)` (blue-600)
  - Icon Color: `white`
  - Cursor: `pointer`
  - Tooltip: "Include Archive Data"

- **Hover (Inactive)**:
  - Background: `rgb(191 219 254)` (blue-200)
  - Icon Color: `rgb(37 99 235)` (blue-600)

- **Hover (Active)**:
  - Background: `rgb(30 64 175)` (blue-700)
  - Icon Color: `white`

- **Active Click**:
  - Background: `rgb(29 78 216)` (blue-800)
  - Icon Color: `white`

**Behavior:**
- On click: Toggles `includeArchiveData` state
- Function: `handlers.setIncludeArchiveData(!handlers.includeArchiveData)`

---

### 1.2 Add Condition Button (Add Icon)

**States:**
- **Enabled**:
  - Background: `rgb(219 234 254)` (blue-100)
  - Icon Color: `rgb(37 99 235)` (blue-600)
  - Cursor: `pointer`
  - Tooltip: "Add Condition"

- **Hover**:
  - Background: `rgb(191 219 254)` (blue-200)
  - Icon Color: `rgb(37 99 235)` (blue-600)
  - Cursor: `pointer`

- **Active**:
  - Background: `rgb(147 197 253)` (blue-300)
  - Icon Color: `rgb(30 64 175)` (blue-700)

- **Disabled**:
  - Background: `rgb(229 231 235)` (grey-200)
  - Icon Color: `grey.600`
  - Cursor: `not-allowed`

**Behavior:**
- On click: Adds a new empty condition row if under `MAX_CONDITIONS` (100)
- If limit reached: Displays error message
- Function: `handlers.handleAddCondition()`

---

### 1.3 Copy Selected Button (ContentCopy Icon)

**States:**
- **Enabled**:
  - Background: `rgb(219 234 254)` (blue-100)
  - Icon Color: `rgb(37 99 235)` (blue-600)
  - Cursor: `pointer`
  - Tooltip: "Copy Selected"
  - Condition: At least one complete row is selected

- **Hover**:
  - Background: `rgb(191 219 254)` (blue-200)
  - Icon Color: `rgb(37 99 235)` (blue-600)

- **Active**:
  - Background: `rgb(147 197 253)` (blue-300)
  - Icon Color: `rgb(30 64 175)` (blue-700)

- **Disabled**:
  - Background: `rgb(229 231 235)` (grey-200) `!important`
  - Icon Color: `grey.600` `!important`
  - Cursor: `not-allowed` `!important`
  - No hover effect
  - Tooltip: Wrapped in `<span style={{ display: 'inline-flex' }}>` for disabled state

**Behavior:**
- On click: Copies selected complete conditions to clipboard
- Displays notification: "Copied N row(s)."
- Function: `handlers.handleCopySelected()`
- Condition: `handlers.canCopy` (at least one complete row selected)

---

### 1.4 Cancel Copy Button (Cancel Icon)

**States:**
- **Visible (when clipboard has content)**:
  - Background: `rgb(254 202 202)` (red-100)
  - Icon Color: `rgb(220 38 38)` (red-600)
  - Cursor: `pointer`
  - Tooltip: "{N} row(s) copied. Click to cancel."

- **Hover**:
  - Background: `rgb(252 165 165)` (red-300)
  - Icon Color: `rgb(220 38 38)` (red-600)

- **Active**:
  - Background: `rgb(248 113 113)` (red-400)
  - Icon Color: `rgb(153 27 27)` (red-700)

**Behavior:**
- On click: Clears clipboard and shows "Copy cancelled." notification
- Function: `handlers.handleCancelCopy()`
- Only visible when `handlers.clipboard` has content

---

### 1.5 Group Selected Button (PlaylistAdd Icon)

**States:**
- **Enabled**:
  - Background: `rgb(219 234 254)` (blue-100)
  - Icon Color: `rgb(37 99 235)` (blue-600)
  - Cursor: `pointer`
  - Tooltip: "Group Selected Conditions"
  - Condition: At least 2 complete rows selected

- **Hover**:
  - Background: `rgb(191 219 254)` (blue-200)
  - Icon Color: `rgb(37 99 235)` (blue-600)

- **Active**:
  - Background: `rgb(147 197 253)` (blue-300)
  - Icon Color: `rgb(30 64 175)` (blue-700)

- **Disabled**:
  - Background: `rgb(229 231 235)` (grey-200) `!important`
  - Icon Color: `grey.600` `!important`
  - Cursor: `not-allowed` `!important`

**Behavior:**
- On click: Creates a group between first and last selected completed rows
- Validates: Requires at least 2 complete rows selected
- Validates: No overlapping groups allowed (must be fully nested or completely separate)
- Validates: Maximum `MAX_GROUPINGS` (200) groups allowed
- Function: `handlers.handleGroupSelected()`

---

### 1.6 Ungroup Selected Button (PlaylistRemove Icon)

**States:**
- **Enabled**:
  - Background: `rgb(219 234 254)` (blue-100)
  - Icon Color: `rgb(37 99 235)` (blue-600)
  - Cursor: `pointer`
  - Tooltip: "Ungroup Selected Conditions"
  - Condition: Selected rows form a valid existing group

- **Hover**:
  - Background: `rgb(191 219 254)` (blue-200)
  - Icon Color: `rgb(37 99 235)` (blue-600)

- **Active**:
  - Background: `rgb(147 197 253)` (blue-300)
  - Icon Color: `rgb(30 64 175)` (blue-700)

- **Disabled**:
  - Background: `rgb(229 231 235)` (grey-200) `!important`
  - Icon Color: `grey.600` `!important`
  - Cursor: `not-allowed` `!important`

**Behavior:**
- On click: Removes the group that matches the selected completed rows
- Validates: Selected rows must form an existing group
- Function: `handlers.handleRemoveGroup()`

---

### 1.7 Delete Selected Button (Delete Icon)

**States:**
- **Enabled**:
  - Background: `rgb(254 202 202)` (red-100)
  - Icon Color: `rgb(220 38 38)` (red-600)
  - Cursor: `pointer`
  - Tooltip: "Delete Selected"
  - Condition: At least one row is selected

- **Hover**:
  - Background: `rgb(252 165 165)` (red-300)
  - Icon Color: `rgb(220 38 38)` (red-600)

- **Active**:
  - Background: `rgb(248 113 113)` (red-400)
  - Icon Color: `rgb(153 27 27)` (red-700)

- **Disabled**:
  - Background: `rgb(229 231 235)` (grey-200) `!important`
  - Icon Color: `grey.600` `!important`
  - Cursor: `not-allowed` `!important`

**Behavior:**
- On click: Removes all selected rows and updates group indices
- Function: `handlers.handleRemoveSelectedConditions()`
- Condition: `handlers.canRemoveSelected` (at least one row selected)

---

### 1.8 Apply Changes from Preview Button (Cached Icon)

**States:**
- **Enabled**:
  - Background: `rgb(219 234 254)` (blue-100)
  - Icon Color: `rgb(37 99 235)` (blue-600)
  - Cursor: `pointer`
  - Tooltip: "Apply Changes from Preview"
  - Condition: Preview query is not empty

- **Hover**:
  - Background: `rgb(191 219 254)` (blue-200)
  - Icon Color: `rgb(37 99 235)` (blue-600)

- **Active**:
  - Background: `rgb(147 197 253)` (blue-300)
  - Icon Color: `rgb(30 64 175)` (blue-700)

- **Disabled**:
  - Background: `rgb(229 231 235)` (grey-200) `!important`
  - Icon Color: `grey.600` `!important`
  - Cursor: `not-allowed` `!important`

**Behavior:**
- On click: Re-generates SQL from current conditions (re-sync preview)
- Function: `handlers.handleParseAndUpdate()`
- Condition: `editableQuery.trim()` is not empty

---

### 1.9 Toggle Preview Button (ExpandMore/ExpandLess Icon)

**States:**
- **Default**:
  - Background: `rgb(219 234 254)` (blue-100)
  - Icon Color: `rgb(37 99 235)` (blue-600)
  - Cursor: `pointer`
  - Tooltip: "Toggle Preview"
  - Icon: `ExpandMore` (collapsed) or `ExpandLess` (expanded)

- **Hover**:
  - Background: `rgb(191 219 254)` (blue-200)
  - Icon Color: `rgb(37 99 235)` (blue-600)

- **Active**:
  - Background: `rgb(147 197 253)` (blue-300)
  - Icon Color: `rgb(30 64 175)` (blue-700)

**Behavior:**
- On click: Toggles preview expansion
- Function: `handlers.setIsPreviewOpen(!handlers.isPreviewOpen)`

---

### 1.10 Save Button

**States:**
- **Default**:
  - Variant: `outlined`
  - Border Color: `rgb(37 99 235)` (blue-600)
  - Border Width: `2px`
  - Text Color: `rgb(37 99 235)` (blue-600)
  - Font Weight: `bold`
  - Icon: `Save` (left)

- **Hover**:
  - Background: `rgb(219 234 254)` (blue-100)
  - Border Color: `rgb(37 99 235)` (blue-600)
  - Border Width: `2px`

- **Active**:
  - Background: `rgb(191 219 254)` (blue-200)
  - Border Color: `rgb(37 99 235)` (blue-600)

**Behavior:**
- On click: Validates conditions and filter name, then saves
- Validations:
  - No incomplete rows
  - Filter name not blank
  - No forbidden characters in filter name (`<`, `>`, `"`)
- Function: `handlers.handleSave()`

---

### 1.11 Run Button

**States:**
- **Default**:
  - Variant: `contained`
  - Background: `rgb(37 99 235)` (blue-600)
  - Text Color: `white`
  - Font Weight: `bold`
  - Box Shadow: `2`
  - Icon: `PlayArrow` (left)

- **Hover**:
  - Background: `rgb(30 64 175)` (blue-700)
  - Box Shadow: `3`

- **Active**:
  - Background: `rgb(29 78 216)` (blue-800)

**Behavior:**
- On click: Validates conditions, then executes query
- Validations:
  - No incomplete rows
- Function: `handlers.handleRun()`

---

## 2. Table Rows

### 2.1 Row States

**Row Background Colors:**
- **Default**: `white`
- **Selected**: `rgb(239 246 255)` (blue-50)
- **Hover**: `rgb(249 250 251)` (grey-50)

**Row Selection Logic:**
- Row is selected: `condition.isSelected === true`
- Checkbox determines selection state

---

### 2.2 Row Cells

#### 2.2.1 Select Cell (Checkbox)

**States:**
- **Unchecked**:
  - Background: `inherit`
  - Size: `small`
  - Color: `primary`
  - Cursor: `pointer`

- **Checked**:
  - Background: `inherit`
  - Size: `small`
  - Color: `primary`
  - Cursor: `pointer`

- **Disabled**:
  - Disabled when row is not complete
  - Condition: `!handlers.isRowComplete(condition)`

**Behavior:**
- On click: Toggles row selection
- Function: `handlers.handleConditionChange(condition.id, 'isSelected', e.target.checked)`

---

#### 2.2.2 Group Cell (Parentheses Display)

**Display Rules:**
- Shows colored parentheses for groups starting/ending at this row's index
- Colors: Dynamically assigned using `getGroupColor(groupIndex)` (HSL-based)
- Font Weight: `bold`
- Alignment: `center`

**Parentheses Logic:**
- Open parentheses: `groups.filter(g => g.start === index)` (sorted by end descending)
- Close parentheses: `groups.filter(g => g.end === index)` (sorted by start descending)

---

#### 2.2.3 Object Cell (SearchableDropdown)

**Dropdown Behavior:**
- Opens on focus (`openOnFocus={true}`)
- Width: Popper `minWidth` 300px
- Placement: `bottom-start`
- Tooltip: Shows full value on hover

**States:**
- **Default**: 
  - Background: `inherit`
  - Text Color: `text.primary`
  - Border: Standard Material UI TextField

- **Hover**:
  - Dropdown highlights option

- **Disabled**:
  - Disabled when row is not enabled
  - Condition: `!isEnabled`

**Options:**
- Object keys from `handlers.mockSchema`

**Behavior:**
- On change: Updates object and clears column, operator, value
- Function: `handlers.handleConditionChange(condition.id, 'object', value)`

---

#### 2.2.4 Field Cell (HierarchicalDropdown)

**Dropdown Behavior:**
- Opens on focus (`openOnFocus={true}`)
- Width: `minWidth: 300px` (fixed)
- Placement: `bottom-start`
- Max Height: `150px` with vertical scrollbar
- No horizontal scrollbar
- Indentation: 0 for Tab, 4ch for Group, 8ch for Field

**Tree Structure:**
- Level 0 (Tab): Uppercase, 0.625rem, semibold, grey
- Level 1 (Group): Normal case, 0.75rem, bold, grey, 4ch indentation
- Level 2 (Field): Normal styling, selectable, 8ch indentation

**Search Behavior:**
- When typing: Shows filtered results with full path "Tab > Group > Field"
- When no search: Shows full hierarchical tree

**Tooltip:**
- Shows full path "Tab > Group > Field" on hover
- Only displays field name in input

**States:**
- **Default**:
  - Background: `inherit`
  - Text Color: `text.primary`
  - Display: Shows field name only (if value exists)

- **Dropdown Open**:
  - Shows hierarchical tree
  - Tabs and Groups are headers (not selectable)
  - Only Fields are selectable

- **Disabled**:
  - Disabled when row is not enabled or no object selected
  - Condition: `!isEnabled || !condition.object`

**Behavior:**
- On change: Updates column field
- On click (value exists): Shows dropdown with full tree
- Function: `handlers.handleConditionChange(condition.id, 'column', value)`

---

#### 2.2.5 Operator Cell (Select)

**Select Behavior:**
- Full width
- Small size
- Color: `primary`

**States:**
- **Default**:
  - Background: `transparent`
  - Border: Standard Material UI Select

- **Hover**:
  - Background: `rgb(239 246 255)` (blue-50)

- **Disabled**:
  - Disabled when row is not enabled or no column selected
  - Condition: `!isEnabled || !condition.column`

**Options:**
- Determined by field type: `handlers.operatorMap[fieldType]`
- Display: Title case (first letter uppercase, rest lowercase)

**Behavior:**
- On change: Updates operator and resets value if necessary
- Function: `handlers.handleConditionChange(condition.id, 'operator', value)`

---

#### 2.2.6 Value Cell (Dynamic Input)

**Input Types Based on Operator and Field Type:**

**A. IsNullValueInput (Yes/No Toggle)**
- Shown for: `operator === 'is null'` and fieldType in `['date', 'text', 'number', 'dropdown']`

**States:**
- **Unselected**:
  - Background: `rgb(229 231 235)` (grey-200)
  - Text Color: `rgb(107 114 128)` (grey-500)

- **Selected**:
  - Background: `rgb(239 246 255)` (blue-50)
  - Text Color: `rgb(37 99 235)` (blue-600)

- **Hover (Unselected)**:
  - Background: `rgb(209 213 219)` (grey-300)

- **Hover (Selected)**:
  - Background: `rgb(191 219 254)` (blue-200)

**B. MultiSelectDropdown (Dropdown Field)**
- Shown for: `isDropdownField === true`

**States:**
- Chip Colors:
  - Background: `rgb(219 234 254)` (blue-100)
  - Text Color: `rgb(30 64 175)` (blue-800)
  - Delete Icon: `rgb(37 99 235)` (blue-600)

- "+N" Button:
  - Color: `rgb(37 99 235)` (blue-600)
  - Font Weight: 600
  - Hover: `rgba(37, 99, 235, 0.08)`

**Behavior:**
- Displays up to 40 characters of chips
- "+N" opens popover showing all selected values
- Popover: Width matches TextField, maxHeight 150px
- Popover header: "Selected Values (N)"
- Popover chips same styling as dropdown chips

**C. DateRangeInput**
- Shown for: `fieldType === 'date'` and `operator in ['in', 'not in']`

**D. DateTimePicker**
- Shown for: `fieldType === 'date'` and `operator in ['on', 'on or before', 'on or after']`

**E. DateTimeRangeInput**
- Shown for: `fieldType === 'date'` and `operator in ['between', 'not between']`

**F. Number/Text TextField**

**Number Field:**
- Type: `number`
- Input Props: `min: -2147483647`, `max: 2147483647`

**States:**
- **Default**:
  - Type: `number` or `text` based on fieldType
  - Size: `small`
  - Color: `primary`
  - Border: Standard Material UI TextField

- **Disabled**:
  - Disabled when row is not enabled or no column selected
  - Condition: `!isEnabled || !condition.column`

**Validation (Number Field onBlur):**
- If value < -2147483647: Clamp to -2147483647, show error
- If value > 2147483647: Clamp to 2147483647, show error
- Error message: "Number value must be between -2,147,483,647 and 2,147,483,647"
- Error auto-clears after 10 seconds

**Behavior:**
- On change: Updates value
- On blur (number field): Validates range and clamps if out of bounds
- Function: `handlers.handleConditionChange(condition.id, 'value', value)`

---

#### 2.2.7 And/Or Cell (ToggleButtonGroup)

**States:**
- **Default**:
  - Size: `small`
  - Color: `primary`
  - Full width

- **Selected**:
  - AND or OR value selected
  - Material UI default selected styling

- **Disabled**:
  - Disabled when row is not complete or is last complete row
  - Condition: `!handlers.isRowComplete(condition) || handlers.isLastCompleteRow(condition, handlers.conditions)`

**Behavior:**
- On change: Updates grouping value
- Function: `handlers.handleConditionChange(condition.id, 'grouping', newVal)`

---

## 3. Paste Row

**Appearance:**
- Row with dashed border border
- Button: "Paste Here"
- Icon: `ContentPaste`

**States:**
- **Visible**: When `canPaste && hoveredPasteIndex === index`
- **Hover**:
  - Button background: `blue-50`
  - Icon color: `blue-600`

**Behavior:**
- On hover: Sets `hoveredPasteIndex`
- On click: If clipboard is empty, copies current selection first; otherwise pastes clipboard contents
- Function: `handlers.handlePaste(index)`

**Position:**
- Appears between rows when clipboard has content
- Top row and after each condition row

---

## 4. Error/Success Messages

### 4.1 Error Message

**Position:** Inline in action bar between "Include Archive Data" icon and "+" icon

**States:**
- **Visible**: When `handlers.error` is not empty
- Background: `rgb(254 226 226)` (bg-red-100)
- Text Color: `rgb(185 28 28)` (text-red-700)
- Font Size: `0.75rem`
- Font Weight: 600 (bold)
- Padding: `py: 0.5, px: 1`
- Border Radius: `1`
- White Space: `nowrap`
- Overflow: `hidden`
- Text Overflow: `ellipsis`
- Cursor: `pointer`
- Tooltip: Shows full message on hover

**Behavior:**
- Auto-clears based on specific actions (e.g., after 10s for number validation)

---

### 4.2 Copy Notification

**Position:** Inline in action bar after error message (or between icons)

**States:**
- **Visible**: When `handlers.copyNotification` is not empty
- Background: `rgb(240 253 244)` (bg-green-50)
- Text Color: `rgb(20 83 45)` (text-green-900)
- Font Size: `0.75rem`
- Font Weight: 600
- Padding: `py: 0.5, px: 1`
- Border Radius: `1`
- Auto-clears after 3 seconds

**Behavior:**
- Shows "Copied N row(s)." message
- Or "Copy cancelled." message

---

## 5. SQL Preview Section

### 5.1 Preview Header

**Elements:**
- Typography: "Preview:"
- Apply Changes from Preview button (Cached icon)
- Toggle Preview button (ExpandMore/ExpandLess)

### 5.2 Preview Content

**Content:**
- Editable Box (`contentEditable`)
- Background: `white`
- Border: `1px solid grey.300`
- Font Family: `monospace`
- Font Size: `0.75rem`
- Padding: `1`
- Min Height: `100px`
- Border Radius: `1`

**States:**
- **Default**:
  - Border Color: `grey.300`
  - Placeholder: "SQL query will appear here..."

- **Focus**:
  - Border Color: `primary.main`
  - Border Width: `2`

**Parentheses Styling:**
- Color: Dynamically assigned from `parenColors[colorIndex]`
- Font Weight: `bold`
- Font Size: `0.875rem` (2px larger than other text)
- Letter Spacing: `0.2em` (wider than normal)
- Display: Colored HTML spans via `handlers.renderColoredQuery()`

**Behavior:**
- On input: Updates `editableQuery`
- On change: Syncs with conditions when Apply Changes clicked
- SQL generated via `generateSql(conditions, groups)`

---

## 6. Footer Section

### 6.1 Filter Name Input

**States:**
- **Default**:
  - Label: "Filter name"
  - Placeholder: "e.g., High Priority Interactions"
  - Size: `small`
  - Color: `primary`
  - Width: `flexGrow: 1, maxWidth: 400`

### 6.2 Save Button

See section 1.10

### 6.3 Run Button

See section 1.11

---

## 7. Row Enable/Disable Logic

**Enabling Rules:**
- Row 0: Always enabled
- Row N (where N > 0): Enabled if:
  - Row N-1 is complete: `handlers.isRowComplete(handlers.conditions[index - 1])`
  - OR Row N is already complete: `handlers.isRowComplete(condition)`

**Purpose:** Ensures users complete rows sequentially, but allows editing already-completed rows

---

## 8. Visual Consistency

### 8.1 Colors

**Primary Blue:**
- Default: `rgb(37 99 235)` (blue-600)
- Light: `rgb(219 234 254)` (blue-100)
- Lighter: `rgb(191 219 254)` (blue-200)
- Darker: `rgb(30 64 175)` (blue-700)
- Darkest: `rgb(29 78 216)` (blue-800)
- Background: `rgb(239 246 255)` (blue-50)

**Primary Red:**
- Default: `rgb(220 38 38)` (red-600)
- Light: `rgb(254 202 202)` (red-100)
- Lighter: `rgb(252 165 165)` (red-300)
- Darker: `rgb(153 27 27)` (red-700)
- Error Background: `rgb(254 226 226)` (bg-red-100)
- Error Text: `rgb(185 28 28)` (text-red-700)

**Grey:**
- Default: `rgb(229 231 235)` (grey-200)
- Text: `grey.600`
- Hover: `rgb(249 250 251)` (grey-50)
- Disabled BG: `rgb(229 231 235)` (grey-200)
- Unselected: `rgb(107 114 128)` (grey-500)
- Hover unselected: `rgb(209 213 219)` (grey-300)

**Success:**
- Background: `rgb(240 253 244)` (bg-green-50)
- Text: `rgb(20 83 45)` (text-green-900)

### 8.2 Font Sizes

- Base: `12px` (0.75rem)
- Headers: `0.75rem` (uppercase)
- Small: `0.625rem` (Tabs in hierarchical dropdown)
- Parentheses in Preview: `0.875rem` (2px larger)
- Regular: `0.75rem`
- Body: `0.75rem`

### 8.3 Spacing

- Icon buttons: `size="small"`
- Table cells: Standard padding
- Chips: Small size
- Buttons: Standard spacing

---

## 9. Tooltip Behavior

**Tooltips are displayed for:**
- All action bar buttons
- Error messages (on hover, shows full text)
- Disabled buttons (wrapped in `<span style={{ display: 'inline-flex' }}>`)

**Position:** Bottom by default, adjusted per element needs

---

## 10. Scroll Behavior

### 10.1 Conditions Table
- Max Height: `240px`
- Overflow: `auto`
- Background: `rgb(239 246 255)` (blue-50)

### 10.2 Field Dropdown
- Max Height: `150px`
- Overflow Y: `scroll` (vertical)
- Overflow X: `hidden` (no horizontal)
- Min Width: `300px`

### 10.3 MultiSelectDropdown Popover
- Max Height: `150px`
- Overflow Y: `auto`

---

This completes the detailed solution design for the Query Builder component.
