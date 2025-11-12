# Query Builder Application - Complete Requirements Document for ShadCN Implementation

**Version:** 2.0  
**Date:** December 2024  
**Document Type:** Functional & Technical Requirements  
**Target Framework:** React 18+ with ShadCN UI (Tailwind CSS)  
**Target Audience:** AI Development Systems, Developers, QA Engineers

---

## Quick Start Guide for AI

This document provides complete specifications for rebuilding a Query Builder application using **ShadCN UI** components. The original application was built with Material UI, but all functionality, validations, accessibility features, and behaviors must be replicated exactly using ShadCN UI components and Tailwind CSS.

### Key Requirements:
1. **Use ShadCN UI components** (not Material UI)
2. **Maintain exact functionality** from the original
3. **Implement full keyboard accessibility** (WCAG 2.1 AA)
4. **Apply all validations** and constraints
5. **Preserve all behaviors** and user interactions
6. **Use Tailwind CSS** for styling (not Material UI styling)

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Technology Stack & Architecture](#2-technology-stack--architecture)
3. [Complete Feature List](#3-complete-feature-list)
4. [UI/UX Specifications](#4-uiux-specifications)
5. [Component Structure](#5-component-structure)
6. [Keyboard Accessibility Requirements](#6-keyboard-accessibility-requirements)
7. [Validation Rules & Constraints](#7-validation-rules--constraints)
8. [Performance Requirements](#8-performance-requirements)
9. [Security Requirements](#9-security-requirements)
10. [Data Structures & State Management](#10-data-structures--state-management)
11. [SQL Generation Logic](#11-sql-generation-logic)
12. [Error Handling](#12-error-handling)
13. [Testing Requirements](#13-testing-requirements)
14. [Implementation Checklist](#14-implementation-checklist)

---

## 1. Executive Summary

### 1.1 Purpose
The Query Builder is a React-based web application that allows users to build complex SQL queries through an intuitive visual interface. Users can create filter conditions, group them logically, and generate SQL queries without writing code.

### 1.2 Key Features
- Visual query building with intuitive interface
- Support for multiple data types (text, number, date, dropdown)
- Logical grouping with parentheses
- Copy/paste functionality for conditions
- SQL query generation and preview
- Filter name management
- Archive data inclusion toggle
- Real-time SQL generation
- Full keyboard accessibility
- Comprehensive input validation
- Performance optimizations
- XSS and SQL injection prevention

### 1.3 Target UI Framework
- **Primary UI Library:** ShadCN UI (React components built on Radix UI)
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Date Pickers:** react-day-picker or ShadCN calendar component
- **Popovers/Dialogs:** ShadCN Popover and Dialog components

---

## 2. Technology Stack & Architecture

### 2.1 Core Technologies
```
- React 18+ (Functional Components with Hooks)
- TypeScript (recommended) or JavaScript
- ShadCN UI components
- Tailwind CSS for styling
- DOMPurify for XSS prevention
- date-fns for date manipulation (optional)
- React Hook Form (optional, for form validation)
```

### 2.2 Required ShadCN Components
```bash
# Install all required components
npx shadcn-ui@latest add button
npx shadcn-ui@latest add input
npx shadcn-ui@latest add select
npx shadcn-ui@latest add checkbox
npx shadcn-ui@latest add table
npx shadcn-ui@latest add dialog
npx shadcn-ui@latest add popover
npx shadcn-ui@latest add tooltip
npx shadcn-ui@latest add toggle-group
npx shadcn-ui@latest add badge
npx shadcn-ui@latest add command
npx shadcn-ui@latest add card
npx shadcn-ui@latest add toast
npx shadcn-ui@latest add label
npx shadcn-ui@latest add scroll-area
npx shadcn-ui@latest add separator
npx shadcn-ui@latest add alert
```

### 2.3 Additional Dependencies
```bash
npm install lucide-react          # Icons
npm install dompurify             # XSS prevention
npm install date-fns              # Date utilities (optional)
npm install react-day-picker      # Date picker (if needed)
```

### 2.4 Project Structure
```
src/
├── components/
│   └── QueryBuilder/
│       ├── QueryBuilder.tsx (main component)
│       ├── ActionBar/
│       │   └── ActionBar.tsx
│       ├── ConditionsTable/
│       │   ├── ConditionsTable.tsx
│       │   └── ConditionRow/
│       │       ├── ConditionRow.tsx
│       │       ├── ObjectCell.tsx
│       │       ├── ColumnCell.tsx
│       │       ├── OperatorCell.tsx
│       │       ├── ValueCell.tsx
│       │       └── GroupingCell.tsx
│       ├── Footer/
│       │   └── FooterSection.tsx
│       ├── PasteRow/
│       │   └── PasteRow.tsx
│       └── hooks/
│           └── useQueryBuilder.ts
├── components/ui/               # ShadCN components
│   ├── button.tsx
│   ├── input.tsx
│   ├── select.tsx
│   └── ... (all installed components)
├── lib/
│   ├── constants/
│   │   ├── config.ts
│   │   ├── operators.ts
│   │   └── schema.ts
│   ├── utils/
│   │   ├── sqlGenerator.ts
│   │   ├── sqlHelpers.ts
│   │   └── sanitization.ts
│   └── hooks/
│       └── useDebounce.ts
└── types/
    └── queryBuilder.ts
```
---

## 3. Complete Feature List

### 3.1 Core Functionality

#### 3.1.1 Condition Management
- **Add Condition:** Button to add new condition row (Keyboard: Ctrl/Cmd + A)
- **Delete Condition:** Delete selected conditions or individual rows (Keyboard: Delete/Backspace)
- **Edit Condition:** Modify object, column, operator, value, and grouping
- **Select Conditions:** Checkbox selection for multiple conditions (Keyboard: Space when row focused)
- **Row Completion:** Validation for complete rows (object, column, operator, value)
- **Row Enable/Disable:** Rows enabled sequentially based on previous row completion
- **Maximum Conditions:** 100 conditions allowed

#### 3.1.2 Copy/Paste Functionality
- **Copy Selected:** Copy complete conditions to clipboard (Keyboard: Ctrl/Cmd + C)
- **Paste Rows:** Paste copied conditions at specific positions (Keyboard: Ctrl/Cmd + V)
- **Paste Indicators:** Visual indicators showing where paste can occur
- **Auto-scroll:** Automatically scroll to first paste row after copy
- **Notification:** Toast notification showing copy status
- **Maximum Paste:** 50 conditions per paste operation

#### 3.1.3 Grouping Functionality
- **Group Selected:** Group multiple selected conditions with parentheses (Keyboard: Ctrl/Cmd + G)
- **Ungroup:** Remove grouping from conditions
- **Nested Groups:** Support for nested groupings (max depth: 10)
- **Visual Indication:** Color-coded parentheses for different groups
- **AND/OR Toggle:** Toggle logical operators between grouped conditions
- **Maximum Groups:** 200 groups allowed
- **Maximum Nesting Depth:** 10 levels

#### 3.1.4 SQL Generation
- **Real-time Generation:** SQL updates as conditions change (debounced 250ms)
- **Syntax Highlighting:** Color-coded SQL output with syntax highlighting
- **Preview Popover:** Modal/dialog showing generated SQL
- **Maximum Query Length:** 100,000 characters
- **Copy SQL:** Copy generated SQL to clipboard

#### 3.1.5 Filter Management
- **Filter Name:** Input field for filter name (max 60 characters)
- **Save Filter:** Save filter with name validation
- **Run Filter:** Execute filter (callback to parent)
- **Archive Toggle:** Toggle to include/exclude archived data

### 3.2 Data Types & Operators

#### 3.2.1 Supported Data Types
- **Text:** String values (max 255 characters)
- **Number:** Numeric values (integers, decimals)
- **Date:** Date and datetime values
- **Dropdown:** Multi-select dropdown values (max 1000 items)

#### 3.2.2 Operators by Data Type

**Text Operators:**
- `contains` (LIKE '%value%')
- `=` (equals)
- `does not contain` (NOT LIKE '%value%')
- `starts with` (LIKE 'value%')
- `ends with` (LIKE '%value')
- `is null` (IS NULL / IS NOT NULL)

**Number Operators:**
- `=` (equals)
- `<>` (not equals)
- `>` (greater than)
- `>=` (greater than or equal)
- `<` (less than)
- `<=` (less than or equal)
- `is null` (IS NULL / IS NOT NULL)

**Date Operators:**
- `on` (=)
- `on or before` (<=)
- `on or after` (>=)
- `between` (BETWEEN ... AND ...)
- `not between` (NOT BETWEEN ... AND ...)
- `in` (IN relative date periods)
- `not in` (NOT IN relative date periods)
- `is null` (IS NULL / IS NOT NULL)

**Dropdown Operators:**
- `in` (IN (...))
- `not in` (NOT IN (...))
- `is null` (IS NULL / IS NOT NULL)

### 3.3 Value Input Types

#### 3.3.1 Text Input
- Standard text input field (ShadCN Input component)
- Max length: 255 characters
- Validation on paste and manual entry

#### 3.3.2 Number Input
- Number input field (ShadCN Input with type="number")
- Supports integers and decimals
- Range: -2147483648 to 2147483647

#### 3.3.3 Date Input
- **Single Date:** Date picker for exact dates (react-day-picker)
- **Date Range:** Start and end date pickers for BETWEEN operator
- **Relative Dates:** Period selector (Current/Past/Future) with n and unit (Days/Weeks/Months/Years)
- **Time Support:** Optional time picker for datetime fields

#### 3.3.4 Multi-Select Dropdown
- Dropdown with search/filter capability (ShadCN Command + Popover)
- Multiple selection with badges (ShadCN Badge) display
- Max items: 1000 (for performance)
- Scrollable dropdown for large lists

#### 3.3.5 IS NULL Input
- Yes/No toggle (ShadCN ToggleGroup) for IS NULL / IS NOT NULL operators

---
## 4. UI/UX Specifications

### 4.1 Layout Structure (ShadCN/Tailwind)

#### 4.1.1 Main Container
```tsx
<div className="max-w-[1300px] mx-auto p-6 bg-gray-100 min-h-screen">
  <Card className="p-6 shadow-lg">
    {/* Query Builder Content */}
  </Card>
</div>
```

#### 4.1.2 Action Bar (Top Section)
- **Component:** Card or div with Tailwind classes
- **Background:** `bg-muted/50` or `bg-gray-50`
- **Padding:** `px-4 py-3`
- **Layout:** Flex row with space-between
- **Left:** "Define conditions:" label, Archive data toggle, Error notification
- **Right:** Action buttons (Add, Copy, Group, Delete, Cancel Copy)

#### 4.1.3 Conditions Table
- **Component:** ShadCN Table component
- **Container:** ScrollArea with `max-h-[240px] overflow-y-auto`
- **Background:** `bg-blue-50` (light blue: `rgb(239 246 255)`)
- **Row Hover:** `hover:bg-muted/50`
- **Selected Row:** `bg-blue-100` or `bg-accent`
- **Focused Row:** `focus-visible:ring-2 focus-visible:ring-ring`

#### 4.1.4 Footer Section
- **Background:** `bg-muted/50`
- **Padding:** `px-4 py-3`
- **Layout:** Flex row with space-between
- **Left:** Filter name input (max-w-md)
- **Right:** Action buttons (Preview, Save, Run)

### 4.2 Component Specifications (ShadCN Equivalents)

#### 4.2.1 ActionBar Component
```tsx
import { Button } from "@/components/ui/button"
import { Plus, Copy, Trash2, FolderPlus, FolderMinus, X } from "lucide-react"

<Card className="p-4 mb-4">
  <div className="flex justify-between items-center">
    <div className="flex items-center gap-4">
      <Label>Define conditions:</Label>
      <Switch checked={includeArchive} onCheckedChange={handleToggle} />
    </div>
    <div className="flex gap-2">
      <Button onClick={handleAdd} size="sm">
        <Plus className="h-4 w-4 mr-2" />
        Add Condition
      </Button>
      {/* Other buttons */}
    </div>
  </div>
</Card>
```

#### 4.2.2 ConditionsTable Component
```tsx
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ScrollArea } from "@/components/ui/scroll-area"

<ScrollArea className="max-h-[240px] mb-4">
  <Table>
    <TableHeader className="sticky top-0 bg-background">
      <TableRow>
        <TableHead className="w-12"><Checkbox /></TableHead>
        <TableHead>Object</TableHead>
        <TableHead>Column</TableHead>
        <TableHead>Operator</TableHead>
        <TableHead>Value</TableHead>
        <TableHead>AND/OR</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      {conditions.map((condition, index) => (
        <ConditionRow key={condition.id} condition={condition} index={index} />
      ))}
    </TableBody>
  </Table>
</ScrollArea>
```

#### 4.2.3 FooterSection Component
```tsx
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Save, Play, Eye } from "lucide-react"

<div className="flex justify-between items-center mt-4 p-4 bg-muted/50">
  <div className="flex-1 max-w-md">
    <Label htmlFor="filter-name">Filter Name</Label>
    <Input
      id="filter-name"
      value={filterName}
      onChange={(e) => handleFilterNameChange(e.target.value)}
      maxLength={60}
      placeholder="Enter filter name"
    />
  </div>
  <div className="flex gap-2">
    <Button variant="outline" onClick={handlePreview}>
      <Eye className="h-4 w-4 mr-2" />
      Preview
    </Button>
    <Button variant="outline" onClick={handleSave} disabled={!canSave}>
      <Save className="h-4 w-4 mr-2" />
      Save
    </Button>
    <Button onClick={handleRun} disabled={!canRun}>
      <Play className="h-4 w-4 mr-2" />
      Run
    </Button>
  </div>
</div>
```

### 4.3 Styling Guidelines (Tailwind CSS)

#### 4.3.1 Colors
- **Primary:** `bg-blue-600`, `text-blue-600`, `border-blue-600`
- **Selected:** `bg-blue-50` or `bg-accent`
- **Hover:** `hover:bg-muted/50`
- **Error:** `text-red-600`, `border-red-600`, `bg-red-50`
- **Success:** `text-green-600`, `bg-green-50`

#### 4.3.2 Spacing
- **Padding:** `p-4` (16px), `px-2 py-1` (8px horizontal, 4px vertical)
- **Gaps:** `gap-2` (8px), `gap-4` (16px)
- **Margins:** `mb-4` (16px bottom margin)

#### 4.3.3 Typography
- **Text sizes:** `text-sm` (14px), `text-xs` (12px), `text-base` (16px)
- **Font weights:** `font-semibold` (600), `font-medium` (500)
- **Monospace:** `font-mono` for SQL preview

---
## 5. Keyboard Accessibility Requirements

### 5.1 Global Keyboard Shortcuts

| Shortcut | Action | Implementation |
|----------|--------|----------------|
| `Ctrl/Cmd + A` | Add Condition | ActionBar component |
| `Ctrl/Cmd + C` | Copy Selected | ActionBar component (when not in input) |
| `Ctrl/Cmd + G` | Group Selected | ActionBar component (when not in input) |
| `Ctrl/Cmd + Delete/Backspace` | Delete Selected | ActionBar component (when not in input) |
| `Esc` | Cancel Copy | ActionBar component (when clipboard active) |

**Implementation Example:**
```tsx
useEffect(() => {
  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
      return;
    }
    const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
    const ctrlKey = isMac ? e.metaKey : e.ctrlKey;
    
    if (ctrlKey && e.key === 'a') {
      e.preventDefault();
      handleAddCondition();
    }
    // ... other shortcuts
  };
  window.addEventListener('keydown', handleKeyDown);
  return () => window.removeEventListener('keydown', handleKeyDown);
}, []);
```

### 5.2 Table Navigation

| Key | Action | Implementation |
|-----|--------|----------------|
| `Arrow Up` | Move focus to previous row | ConditionsTable component |
| `Arrow Down` | Move focus to next row | ConditionsTable component |
| `Space` | Toggle checkbox (if row complete) | ConditionsTable component |
| `Enter` | Focus value input field | ConditionsTable component |
| `Tab` | Navigate through cells | Native browser behavior |
| `Shift + Tab` | Navigate backwards | Native browser behavior |

### 5.3 Focus Management

- **Visible Focus Ring:** `focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2`
- **Focus Trapping:** ShadCN Dialog/Popover components handle this automatically
- **Focus Return:** Return focus to trigger element when dialog closes

### 5.4 ARIA Attributes

**ActionBar:** `role="toolbar"`, `aria-label="Define conditions toolbar"`

**Table:** `role="table"`, `aria-label="Query conditions table"`

**Buttons:** `aria-label` for icon buttons, `aria-disabled` for disabled states

**Inputs:** `aria-label`, `aria-invalid` for error states, `aria-describedby` for error messages

**Checkboxes:** `aria-checked`, `aria-label`

**Dialog/Popover:** `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, `aria-describedby`

### 5.5 Skip Links

```tsx
<a href="#action-bar" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-blue-600 focus:text-white focus:rounded">
  Skip to action bar
</a>
```

---

## 6. Validation Rules & Constraints

### 6.1 Input Validation Limits

| Field | Maximum | Constant | Enforcement |
|-------|---------|----------|-------------|
| String Value | 255 characters | `MAX_STRING_VALUE_LENGTH` | HTML maxLength + validation |
| Filter Name | 60 characters | `MAX_FILTER_NAME_LENGTH` | HTML maxLength + validation |
| IN Clause Items | 1000 items | `MAX_IN_CLAUSE_ITEMS` | Truncation with warning |
| Conditions | 100 | `MAX_CONDITIONS` | Disable Add button |
| Groups | 200 | `MAX_GROUPINGS` | Validation on group creation |
| Group Nesting Depth | 10 levels | `MAX_GROUP_NESTING_DEPTH` | Validation on group creation |
| Paste Conditions | 50 | `MAX_PASTE_CONDITIONS` | Truncation before paste |
| SQL Query Length | 100,000 characters | `MAX_SQL_QUERY_LENGTH` | Validation during generation |

### 6.2 Row Completion Validation

A row is complete when:
- Object is selected
- Column is selected
- Operator is selected
- Value is valid based on operator type:
  - **IS NULL:** Value must be "Yes" or "No"
  - **Array values:** Must have at least 1 item
  - **Date objects:** Must have required properties
  - **Regular values:** Must not be empty, null, or undefined

### 6.3 Save/Run Validation

- Filter name required (non-empty, max 60 chars)
- At least one complete condition required
- SQL query length within limits
- All rows complete or cleared

---

## 7. Constants & Configuration

### 7.1 Performance Limits (config.ts)

```typescript
export const MAX_CONDITIONS = 100;
export const MAX_GROUPINGS = 200;
export const MAX_STRING_VALUE_LENGTH = 255;
export const MAX_IN_CLAUSE_ITEMS = 1000;
export const MAX_PASTE_CONDITIONS = 50;
export const MAX_SQL_QUERY_LENGTH = 100000;
export const MAX_FILTER_NAME_LENGTH = 60;
export const MAX_GROUP_NESTING_DEPTH = 10;

export const getGroupColor = (groupIndex: number): string => {
  const hue = (groupIndex * 137.508) % 360;
  const saturation = 60 + (groupIndex % 3) * 15;
  const lightness = 45 + (groupIndex % 4) * 5;
  return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
};
```

### 7.2 Operator Mappings (operators.ts)

```typescript
export const operatorMap = {
  text: ['contains', '=', 'does not contain', 'starts with', 'ends with', 'is null'],
  number: ['=', '<>', '>', '>=', '<', '<=', 'is null'],
  date: ['on', 'on or before', 'on or after', 'between', 'not between', 'in', 'not in', 'is null'],
  dropdown: ['in', 'not in', 'is null'],
  default: ['contains', '=', 'does not contain', 'starts with', 'ends with', 'is null'],
};

export const operatorSqlMap = {
  'on': '=',
  'on or before': '<=',
  'on or after': '>=',
  'between': 'BETWEEN',
  'not between': 'NOT BETWEEN',
  'is null': 'IS NULL',
  'contains': 'LIKE',
  'in': 'IN',
  'not in': 'NOT IN',
};
```

---

## 8. Security Requirements

### 8.1 XSS Prevention

**SQL Output Sanitization:**
```typescript
import DOMPurify from 'dompurify';

const renderColoredQuery = (sql: string): string => {
  // Generate colored HTML with span tags
  let coloredHtml = sql;
  // ... coloring logic ...
  
  // Sanitize before returning
  return DOMPurify.sanitize(coloredHtml, {
    ALLOWED_TAGS: ['span'],
    ALLOWED_ATTR: ['style'],
  });
};
```

**Filter Name Sanitization:**
```typescript
export const sanitizeFilterName = (name: string): string => {
  if (!name || typeof name !== 'string') return '';
  let sanitized = name.replace(/<[^>]*>/g, ''); // Remove HTML tags
  sanitized = sanitized
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;');
  sanitized = sanitized.replace(/[<>"]/g, '');
  return sanitized.trim();
};
```

### 8.2 SQL Injection Prevention

**Identifier Quoting:**
```typescript
export const quoteIdentifier = (name: string): string => {
  if (!name) return name;
  return `"${name.replace(/"/g, '""')}"`;
};
```

**String Escaping:**
```typescript
export const escapeSqlString = (value: any): string => {
  if (value === null || value === undefined) return '';
  const str = String(value);
  return str.replace(/'/g, "''"); // Escape single quotes by doubling
};
```

---

## 9. Data Structures

### 9.1 Type Definitions

```typescript
interface Condition {
  id: string;
  object: string;
  column: string;
  operator: string;
  value: string | number | string[] | DateValue | PeriodValue | null;
  grouping: 'AND' | 'OR';
  isSelected: boolean;
}

interface Group {
  id: string;
  start: number;
  end: number;
}

interface DateValue {
  date: string;
  time?: string | null;
}

interface Filter {
  name: string;
  conditions: Condition[];
  groups: Group[];
  includeArchiveData: boolean;
}
```

---

## 10. Custom Components to Build

### 10.1 HierarchicalDropdown

**Base:** ShadCN Command + Popover  
**Features:** Searchable, hierarchical display, keyboard navigation  
**Props:** `options` (hierarchical), `value`, `onChange`, `placeholder`, `disabled`

### 10.2 SearchableDropdown

**Base:** ShadCN Command or Select with search capability  
**Features:** Search/filter, keyboard navigation, clear button  
**Props:** `options` (flat array), `value`, `onChange`, `placeholder`, `disabled`

### 10.3 MultiSelectDropdown

**Base:** ShadCN Popover + Command + Badge  
**Features:** Multi-select with checkboxes, selected values as badges, search, max 1000 items  
**Props:** `options`, `value` (array), `onChange`, `placeholder`, `disabled`, `maxItems`

### 10.4 IsNullValueInput

**Base:** ShadCN ToggleGroup  
**Features:** "Yes" (IS NULL) / "No" (IS NOT NULL) toggle  
**Props:** `value` ("Yes" | "No"), `onChange`, `disabled`

### 10.5 DateTimePicker

**Base:** ShadCN Input + Popover + Calendar (react-day-picker)  
**Features:** Date (MM/DD/YYYY), time (HH:MM AM/PM), optional time  
**Props:** `value` (object with `date` and `time`), `onChange`, `disabled`

### 10.6 DateRangeInput

**Base:** ShadCN Select + Input for number  
**Features:** Period type (Current, Last, Next), number input, unit (Days, Weeks, Months, Years)  
**Props:** `value` (object with `period`, `n`, `unit`), `onChange`, `disabled`

### 10.7 DateTimeRangeInput

**Base:** Two DateTimePicker components  
**Features:** Start date/time, end date/time, validation (start <= end)  
**Props:** `value` (object with `start` and `end`), `onChange`, `disabled`

---

## 11. Key Implementation Files to Reference

Reference these files from the Material UI version for complete logic:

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

5. **`src/lib/constants/config.js`**
   - All MAX_* constants
   - Group color generation function

---

## 12. Implementation Checklist

- [ ] Initialize React project with TypeScript
- [ ] Install and configure Tailwind CSS
- [ ] Install ShadCN UI and all required components
- [ ] Install additional dependencies (lucide-react, DOMPurify, etc.)
- [ ] Set up project structure
- [ ] Create custom input components (HierarchicalDropdown, MultiSelectDropdown, etc.)
- [ ] Implement useQueryBuilder hook with all state and handlers
- [ ] Create QueryBuilder main component
- [ ] Create ActionBar with keyboard shortcuts
- [ ] Create ConditionsTable with keyboard navigation
- [ ] Create ConditionRow with all cell types
- [ ] Create FooterSection with filter preview
- [ ] Implement all validations
- [ ] Add ARIA attributes throughout
- [ ] Implement focus management for dialogs/popovers
- [ ] Add skip links for accessibility
- [ ] Test keyboard accessibility
- [ ] Test all functional requirements
- [ ] Test responsive design
- [ ] Test security (XSS, SQL injection prevention)
- [ ] Performance testing with large datasets

---

**End of Document**

This document provides comprehensive specifications for rebuilding the Query Builder application using ShadCN UI components while maintaining all existing functionality, keyboard accessibility, validations, and behaviors.
