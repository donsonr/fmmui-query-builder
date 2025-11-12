# QueryBuilder Component Refactoring Plan

## Current Structure Analysis

The current `QueryBuilder.js` file is **806 lines long** and contains:
1. An inline `ConditionRow` component (lines 52-251)
2. Main `QueryBuilder` component with multiple UI sections (lines 253-805)
3. Helper functions defined directly in the component
4. Large inline styling blocks
5. Mixed concerns (UI, logic, and styling)

---

## Refactoring Goals

1. **Improve Maintainability**: Break down into smaller, focused components
2. **Enhance Reusability**: Extract reusable UI components
3. **Separate Concerns**: Isolate styling, logic, and presentation
4. **Better Testability**: Smaller components are easier to test
5. **Reduce Cognitive Load**: Each file should have a single responsibility

---

## Proposed Component Structure

### Level 1: Major UI Sections

```
src/components/QueryBuilder/
├── QueryBuilder.js                    (Main container, ~50 lines)
├── ActionBar/
│   └── ActionBar.js                   (Action toolbar with buttons, ~150 lines)
├── ConditionsTable/
│   ├── ConditionsTable.js             (Table container, ~80 lines)
│   └── TableHeader.js                  (Table header cells, ~40 lines)
├── Preview/
│   ├── PreviewSection.js               (Preview container, ~100 lines)
│   └── PreviewEditor.js                (Editable SQL box, ~60 lines)
└── Footer/
    └── FooterSection.js                (Footer with save/run, ~60 lines)
```

### Level 2: Row Components

```
src/components/QueryBuilder/ConditionRow/
├── ConditionRow.js                     (Main row component, ~120 lines)
├── SelectCell.js                       (Checkbox cell, ~30 lines)
├── GroupCell.js                        (Parentheses display, ~40 lines)
├── ObjectCell.js                       (Object dropdown, ~30 lines)
├── FieldCell.js                        (Field dropdown with tooltip, ~50 lines)
├── OperatorCell.js                     (Operator select, ~40 lines)
├── ValueCell.js                        (Dynamic value input, ~150 lines)
└── GroupingCell.js                     (And/Or toggle, ~40 lines)
```

### Level 3: Support Components

```
src/components/QueryBuilder/ActionBar/
├── ActionBarButtons.js                 (Reusable button component, ~80 lines)
├── ErrorNotification.js                (Error message display, ~50 lines)
├── CopyNotification.js                 (Copy notification, ~40 lines)
└── ArchiveDataButton.js               (Include archive toggle, ~50 lines)
```

---

## Detailed Breakdown

### 1. Main QueryBuilder Component (QueryBuilder.js)

**Current Size:** Lines 253-805 (553 lines)

**Proposed Size:** ~50 lines

**Responsibilities:**
- Render main layout structure
- Use `useQueryBuilder` hook
- Compose child components
- Pass data and handlers down

**Structure:**
```jsx
export default function QueryBuilder() {
  const handlers = useQueryBuilder({});
  
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'grey.100', p: 3 }}>
      <Paper elevation={3} sx={{ p: 3, maxWidth: '1400px', mx: 'auto' }}>
        <Typography variant="h4" gutterBottom>
          Query Builder - Material UI
        </Typography>
        
        <ActionBar handlers={handlers} />
        <ConditionsTable handlers={handlers} conditions={handlers.conditions} />
        <PreviewSection handlers={handlers} />
        <FooterSection handlers={handlers} />
      </Paper>
    </Box>
  );
}
```

---

### 2. Action Bar Component (ActionBar.js)

**Current Size:** Lines 316-537 (222 lines)

**Proposed Size:** ~150 lines

**Extract:**
- Left side: "Define conditions" label, Include Archive button, Error/Copy notifications
- Right side: Add, Copy, Cancel, Group, Ungroup, Delete buttons

**Structure:**
```jsx
export default function ActionBar({ handlers }) {
  return (
    <Paper variant="outlined" sx={{ p: 2, mb: 2 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <LeftSection 
          handlers={handlers}
          error={handlers.error}
          copyNotification={handlers.copyNotification}
        />
        <RightSection 
          handlers={handlers}
          canCopy={handlers.canCopy}
          clipboard={handlers.clipboard}
          // ... other props
        />
      </Stack>
    </Paper>
  );
}
```

**New Files to Create:**
- `src/components/QueryBuilder/ActionBar/ActionBar.js` (main component)
- `src/components/QueryBuilder/ActionBar/LeftSection.js` (error/copy notifications)
- `src/components/QueryBuilder/ActionBar/RightSection.js` (action buttons)

---

### 3. Conditions Table Component (ConditionsTable.js)

**Current Size:** Lines 539-657 (119 lines)

**Proposed Size:** ~80 lines

**Extract:**
- Table container with scroll behavior
- Table headers
- Condition row rendering with PasteRow integration

**Structure:**
```jsx
export default function ConditionsTable({ handlers, conditions }) {
  const getConditionHelpers = (condition) => {
    const valueInputKey = `${condition.object}.${condition.column}`;
    const isDropdownField = handlers.mockSchemaTypes[valueInputKey] === 'dropdown';
    const fieldType = handlers.mockSchemaTypes[valueInputKey] || 'default';
    const availableOperators = handlers.operatorMap[fieldType] || handlers.operatorMap['default'];
    
    return { isDropdownField, fieldType, availableOperators };
  };

  return (
    <Paper variant="outlined" sx={{ mb: 2, maxHeight: 240, overflow: 'auto', bgcolor: 'rgb(239 246 255)' }}>
      <Table stickyHeader size="small">
        <TableHeader />
        <TableBody>
          {/* PasteRow and ConditionRow rendering */}
        </TableBody>
      </Table>
    </Paper>
  );
}
```

**Helper Functions to Move:**
- `getConditionHelpers` → Keep in ConditionsTable
- `handlers.showIsNullUI`, `handlers.showDateRangeUI`, etc. → Move to `useQueryBuilder` hook

**New Files to Create:**
- `src/components/QueryBuilder/ConditionsTable/ConditionsTable.js`
- `src/components/QueryBuilder/ConditionsTable/TableHeader.js`

---

### 4. Condition Row Component (Already Exists)

**Current:** Lines 52-251 (200 lines) - Already defined inline

**Proposed:** Extract to separate file and break into sub-components

**New Structure:**
```
ConditionRow.js (main, ~40 lines)
├── SelectCell.js (checkbox)
├── GroupCell.js (parentheses)
├── ObjectCell.js (object dropdown)
├── FieldCell.js (field dropdown with tooltip logic)
├── OperatorCell.js (operator select)
├── ValueCell.js (dynamic value input - most complex)
└── GroupingCell.js (And/Or toggle)
```

**ValueCell.js is the most complex** (~150 lines) because it handles:
- IsNullValueInput
- MultiSelectDropdown
- DateRangeInput
- DateTimePicker
- DateTimeRangeInput
- TextField (with number validation)

---

### 5. Preview Section Component

**Current Size:** Lines 659-742 (84 lines)

**Proposed Size:** ~100 lines (split into container and editor)

**Structure:**
```jsx
export default function PreviewSection({ handlers }) {
  return (
    <Paper variant="outlined" sx={{ mb: 2, bgcolor: 'grey.50' }}>
      <PreviewHeader handlers={handlers} />
      <Collapse in={handlers.isPreviewOpen}>
        <PreviewEditor handlers={handlers} />
      </Collapse>
    </Paper>
  );
}
```

**New Files to Create:**
- `src/components/QueryBuilder/Preview/PreviewSection.js`
- `src/components/QueryBuilder/Preview/PreviewHeader.js` (with toggle and apply buttons)
- `src/components/QueryBuilder/Preview/PreviewEditor.js` (editable SQL box)

---

### 6. Footer Section Component

**Current Size:** Lines 744-801 (58 lines)

**Proposed Size:** ~60 lines (can remain simple)

**Structure:**
```jsx
export default function FooterSection({ handlers }) {
  return (
    <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between">
      <FilterNameInput handlers={handlers} />
      <ActionButtons handlers={handlers} />
    </Stack>
  );
}
```

**New Files to Create:**
- `src/components/QueryBuilder/Footer/FooterSection.js`
- (Optional) `src/components/QueryBuilder/Footer/ActionButtons.js`

---

### 7. Reusable Components

#### 7.1 Action Button Component (ActionBarButtons.js)

**Purpose:** Reusable styled IconButton with consistent styling

**Props:**
- `icon` (React element)
- `tooltip` (string)
- `onClick` (function)
- `disabled` (boolean)
- `colorScheme` ('primary' | 'error')
- `condition` (computes enabled/disabled state)

**Benefits:**
- Reduces code duplication
- Ensures consistent styling
- Easier to update button styles globally

---

#### 7.2 Notification Components

**ErrorNotification.js:**
```jsx
export default function ErrorNotification({ error }) {
  if (!error) return null;
  
  return (
    <Tooltip title={error} placement="bottom">
      <Box sx={{ /* error styling */ }}>
        {error}
      </Box>
    </Tooltip>
  );
}
```

**CopyNotification.js:**
```jsx
export default function CopyNotification({ notification }) {
  if (!notification) return null;
  
  return (
    <Box sx={{ /* success styling */ }}>
      {notification}
    </Box>
  );
}
```

---

## Refactoring Approach

### Phase 1: Extract Major Sections (Low Risk)
1. Extract `ActionBar` component
2. Extract `FooterSection` component
3. Extract `PreviewSection` component
4. Extract `ConditionsTable` component

**Estimated Impact:** Reduces main file from 806 lines to ~50 lines

### Phase 2: Extract ConditionRow (Medium Risk)
1. Move `ConditionRow` to separate file
2. Extract `ValueCell` as separate component (most complex)
3. Extract other cell components as needed

**Estimated Impact:** Each component ~30-50 lines, main file ~20 lines

### Phase 3: Extract Reusable Components (Low Risk)
1. Create `ActionBarButtons` component
2. Create notification components
3. Create helper utility functions

**Estimated Impact:** Consistent styling across all buttons

---

## Benefits of This Refactoring

### 1. Improved Maintainability
- Each file has a single, clear responsibility
- Easier to locate and fix bugs
- Easier to understand the codebase

### 2. Better Code Organization
- Related code is grouped together
- Easier to navigate with modern IDEs
- Clear file structure reflects component hierarchy

### 3. Enhanced Testability
- Smaller components are easier to test
- Can test each component in isolation
- Mock dependencies more easily

### 4. Reduced Cognitive Load
- Developers don't need to understand the entire 806-line file
- Can work on specific components without affecting others
- Clear component boundaries

### 5. Better Collaboration
- Multiple developers can work on different components
- Reduced merge conflicts
- Clear ownership of components

### 6. Performance (Potential)
- Can optimize individual components
- Can memo components independently
- Can lazy load components if needed

---

## Potential Risks and Mitigation

### Risk 1: Breaking Functionality
**Mitigation:** 
- Keep all existing code until new components are verified
- Test thoroughly after each extraction
- Use feature flags if needed

### Risk 2: Over-Engineering
**Mitigation:**
- Only extract what makes sense
- Don't create components for one-off elements
- Keep simple components simple

### Risk 3: Props Drilling
**Mitigation:**
- Keep `handlers` object as main prop
- Use context only if absolutely necessary
- Document props clearly

### Risk 4: Testing Requirements
**Mitigation:**
- Write tests for new components as you extract them
- Maintain existing test coverage
- Use snapshot tests to catch regressions

---

## Implementation Checklist

### Phase 1: Extraction (Week 1)
- [ ] Extract ActionBar component
- [ ] Extract FooterSection component
- [ ] Extract PreviewSection component
- [ ] Extract ConditionsTable component
- [ ] Test all functionality
- [ ] Verify no regressions

### Phase 2: ConditionRow Breakdown (Week 2)
- [ ] Move ConditionRow to separate file
- [ ] Extract ValueCell component
- [ ] Extract other cell components
- [ ] Test all functionality
- [ ] Verify no regressions

### Phase 3: Refinement (Week 3)
- [ ] Create ActionBarButtons component
- [ ] Create notification components
- [ ] Refactor helper functions
- [ ] Optimize re-renders if needed
- [ ] Update documentation

---

## File Structure After Refactoring

```
src/components/QueryBuilder/
├── QueryBuilder.js                    (~50 lines)
├── useQueryBuilder.js                 (unchanged, 525 lines)
├── ActionBar/
│   ├── ActionBar.js                   (~150 lines)
│   ├── LeftSection.js                  (~80 lines)
│   └── RightSection.js                (~100 lines)
├── ConditionsTable/
│   ├── ConditionsTable.js             (~80 lines)
│   ├── TableHeader.js                  (~40 lines)
│   └── tableHelpers.js                (~30 lines)
├── ConditionRow/
│   ├── ConditionRow.js                 (~50 lines)
│   ├── SelectCell.js                   (~30 lines)
│   ├── GroupCell.js                    (~30 lines)
│   ├── ObjectCell.js                   (~30 lines)
│   ├── FieldCell.js                    (~40 lines)
│   ├── OperatorCell.js                 (~40 lines)
│   ├── ValueCell.js                    (~150 lines)
│   └── GroupingCell.js                 (~30 lines)
├── Preview/
│   ├── PreviewSection.js               (~60 lines)
│   ├── PreviewHeader.js                (~50 lines)
│   └── PreviewEditor.js                (~40 lines)
├── Footer/
│   └── FooterSection.js                (~60 lines)
└── shared/
    ├── ActionButton.js                 (~80 lines)
    ├── ErrorNotification.js            (~40 lines)
    └── CopyNotification.js             (~30 lines)
```

**Total Estimated Lines:** ~1500 lines (but organized into 20+ focused files)

**Benefit:** Each file is now maintainable and focused on a single responsibility.

---

## Alternative Approach (Simpler)

If the above seems too aggressive, a simpler approach would be:

### Minimal Refactoring

**Extract only these components:**
1. `ActionBar.js` (lines 316-537)
2. `PreviewSection.js` (lines 659-742)
3. `FooterSection.js` (lines 744-801)
4. Move `ConditionRow` to separate file

**Result:**
- Main `QueryBuilder.js`: ~250 lines
- `ActionBar.js`: ~220 lines
- `PreviewSection.js`: ~84 lines
- `FooterSection.js`: ~58 lines
- `ConditionRow.js`: ~200 lines

**Benefit:** 4 new files, main file reduced by ~450 lines.

---

## Recommendation

**I recommend starting with the Minimal Refactoring approach** because:

1. **Lower Risk**: Fewer changes mean fewer opportunities for bugs
2. **Faster**: Can be completed in 1-2 days
3. **Proven Pattern**: Most of the complexity is already in reasonable-sized components
4. **Future-Proof**: Leaves room for further refactoring if needed

The `ConditionRow` is complex but manageable at 200 lines. The ValueCell logic is intricate but it's better to keep it in one place (within ConditionRow or extracted to ValueCell).

---

## Next Steps (If Approved)

1. Create component files according to plan
2. Move code systematically from `QueryBuilder.js`
3. Ensure all props and handlers are passed correctly
4. Test each component in isolation
5. Test the integrated application
6. Update imports throughout the codebase
7. Update documentation

---

## Timeline Estimate

- **Minimal Refactoring**: 1-2 days
- **Full Refactoring (Phase 1-3)**: 1-2 weeks

---

**Status: AWAITING APPROVAL**

Please review this plan and let me know if you'd like to proceed with:
- A) Minimal Refactoring (recommended)
- B) Full Refactoring (all phases)
- C) Custom approach (specify)
- D) No changes
