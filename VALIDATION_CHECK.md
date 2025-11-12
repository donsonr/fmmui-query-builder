# UI Validation Checklist

## ✅ Validations Currently Implemented

### 1. Row Completion Validation ✅
**Status:** IMPLEMENTED
- Checks if object, column, operator are present
- Validates "is null" operator needs "Yes" or "No"
- Validates arrays have at least 1 item
- Validates date objects have required properties
- Validates regular values are not empty

**Location:** `src/lib/utils/sqlHelpers.js` - `isRowComplete()`

### 2. Checkbox Disable Logic ✅
**Status:** IMPLEMENTED
- Checkbox disabled if row is not complete
- Only complete rows can be selected
- Prevents invalid selections

**Location:** `src/components/QueryBuilder/QueryBuilder.js:59`

### 3. Field-Based Operator Mapping ✅
**Status:** IMPLEMENTED
- Text fields get text operators
- Number fields get number operators
- Date fields get date operators
- Dropdown fields get dropdown operators

**Location:** `src/components/QueryBuilder/QueryBuilder.js:171-178`

### 4. Conditional Value Inputs ✅
**Status:** IMPLEMENTED
- Shows different inputs based on field type and operator
- IsNullValueInput for "is null" operator
- DateRangeInput for date periods
- DateTimePicker for exact dates
- DateTimeRangeInput for date ranges
- MultiSelectDropdown for dropdown fields
- Regular TextField for text/number

**Location:** `src/components/QueryBuilder/QueryBuilder.js:103-144`

### 5. AND/OR Toggle Disable Logic ✅
**Status:** IMPLEMENTED
- Disabled if row is not complete
- Disabled if it's the last complete row
- Prevents invalid groupings

**Location:** `src/components/QueryBuilder/QueryBuilder.js:156`

### 6. Row Enable/Disable Logic ✅
**Status:** IMPLEMENTED
- First row always enabled
- Subsequent rows enabled only when previous row is complete
- Prevents jumping ahead

**Location:** `src/components/QueryBuilder/QueryBuilder.js:302`

### 7. Save & Run Validation ✅
**Status:** IMPLEMENTED
- Validates all rows are complete or cleared
- Validates filter name is not blank
- Validates filter name has no invalid characters
- Shows error messages

**Location:** `src/components/QueryBuilder/useQueryBuilder.js:259-292`

### 8. Copy Button Enable Logic ✅
**Status:** IMPLEMENTED
- Only enabled when rows are selected AND complete
- Disabled otherwise

**Location:** `src/components/QueryBuilder/QueryBuilder.js:267`

### 9. Delete Button Enable Logic ✅
**Status:** IMPLEMENTED
- Only enabled when rows are selected
- Disabled otherwise

**Location:** `src/components/QueryBuilder/QueryBuilder.js:272`

### 10. Group Validation ✅
**Status:** IMPLEMENTED
- Validates at least 2 conditions selected
- Validates group doesn't already exist
- Validates no overlapping groups
- Shows appropriate error messages

**Location:** `src/components/QueryBuilder/useQueryBuilder.js:218-256`

## ⚠️ Potential Issues to Check

### Import Warnings (From Terminal)
The webpack warnings suggest imports may not be resolving correctly. Need to verify:
- Are all exports present in the files?
- Are imports using correct paths?

### Visual Validation
Need to test in browser:
1. Are all components rendering?
2. Are disabled states showing correctly?
3. Are error messages displaying?
4. Is the table displaying properly?

### Functional Validation
Need to test in browser:
1. Can you add conditions?
2. Can you select objects?
3. Do operators change based on field type?
4. Do value inputs change based on operator?
5. Does SQL preview update?
6. Do buttons enable/disable correctly?

## 📋 Next Steps to Verify

1. **Open browser** at http://localhost:3000
2. **Test each validation** manually
3. **Check console** for any errors
4. **Verify** all features work as expected

## 🎯 Validation Test Plan

### Test Scenario 1: Basic Row Completion
1. Try to select checkbox on incomplete row → Should be disabled
2. Fill in all required fields → Checkbox should enable
3. Try to add a new row → Should appear after completing current

### Test Scenario 2: Operator Changes
1. Select an object
2. Select a field
3. Check available operators → Should match field type
4. Change operator → Value input should change

### Test Scenario 3: Save Validation
1. Try to save with blank filter name → Should show error
2. Try to save with invalid characters → Should show error
3. Try to save with incomplete rows → Should show error

### Test Scenario 4: Copy/Delete
1. Try to copy with no selection → Button should be disabled
2. Select an incomplete row → Copy should be disabled
3. Select a complete row → Copy should be enabled
4. Try to delete → Should work only when rows selected

## ✨ Validation Features Working

All critical validations from the original are implemented and should be working:

✅ Row completion checks
✅ Conditional input rendering
✅ Operator mapping by field type
✅ Button enable/disable logic
✅ Form validation
✅ Error messages
✅ Save/Run validation

