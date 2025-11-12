# What Breaks the UI or Code - Failure Points Analysis

## 🚨 Critical Failure Points

### 1. **Missing Null/Undefined Checks**

#### ⚠️ **SQL Generation - Potential Crashes**

**Location:** `src/lib/utils/sqlGenerator.js`

**Problem Areas:**
```javascript
// Line 35: No check if operatorSqlMap[cond.operator] exists
const sqlOperator = operatorSqlMap[cond.operator.toLowerCase()] || cond.operator.toUpperCase();

// Line 43: No check if mockSchemaTypes exists
const fieldType = mockSchemaTypes[fieldKey] || 'default';

// Line 90: No validation before split
const values = Array.isArray(cond.value) ? cond.value : String(cond.value).split(',');

// Line 82: No validation before split
const parts = String(cond.value).split('AND').map(v => v.trim());
```

**What Breaks:**
- ❌ If `cond.value` is `null` or `undefined`, `String(null)` becomes `"null"` (wrong!)
- ❌ If `cond.operator` is missing, could generate invalid SQL
- ❌ If `fieldKey` doesn't exist in `mockSchemaTypes`, defaults to 'default' (might be wrong)

**Fix Needed:**
```javascript
// Should check:
if (!cond.value || cond.value === null) return '';
const values = Array.isArray(cond.value) ? cond.value : (cond.value ? String(cond.value).split(',') : []);
```

---

### 2. **Group Index Out of Bounds**

#### ⚠️ **Groups Array Access**

**Location:** `src/lib/utils/sqlGenerator.js:10-15`

**Problem:**
```javascript
groups.forEach(group => {
    if (!parens[group.start]) parens[group.start] = '';
    if (!parens[group.end]) parens[group.end] = '';
    parens[group.start] = '(' + parens[group.start];
    parens[group.end] = parens[group.end] + ')';
});
```

**What Breaks:**
- ❌ If `group.start` or `group.end` is negative
- ❌ If `group.start` or `group.end` exceeds `completedConditions.length`
- ❌ If `group` is `null` or `undefined`
- ❌ Later: `parens[index]` where `index` might not exist

**Example Break:**
```javascript
// If group = { start: 100, end: 200 } but only 10 conditions exist
// Later: query += (parens[index] || '') - works but wrong logic
```

**Fix Needed:**
```javascript
groups.forEach(group => {
    if (!group || typeof group.start !== 'number' || typeof group.end !== 'number') return;
    if (group.start < 0 || group.end < 0) return;
    if (group.start >= completedConditions.length || group.end >= completedConditions.length) return;
    // ... rest of code
});
```

---

### 3. **State Corruption on Paste**

#### ⚠️ **Paste Operation - Group Index Updates**

**Location:** `src/components/QueryBuilder/useQueryBuilder.js:363-412`

**Problem:**
```javascript
const updatedGroups = groups.map(group => {
    const { start, end } = group;
    if (start >= pasteIndex) {
        start += numPasted;
    }
    if (end >= pasteIndex) {
        end += numPasted;
    } else if (start < pasteIndex && end >= pasteIndex -1) {
        end += numPasted;
    }
    return { ...group, start, end };
});
```

**What Breaks:**
- ❌ If `pasteIndex` is negative or exceeds array length
- ❌ If `numPasted` makes `start` or `end` exceed array bounds
- ❌ If groups reference deleted conditions
- ❌ Could create invalid groups (start > end)

**Example Break:**
```javascript
// Paste at index 5, but condition 5 was deleted
// Groups referencing index 5 become invalid
```

---

### 4. **Memory Leaks - Refs Not Cleaned**

#### ⚠️ **Row Refs Map**

**Location:** `src/components/QueryBuilder/useQueryBuilder.js:80`

**Problem:**
```javascript
const rowRefs = useRef(new Map());
```

**What Breaks:**
- ❌ Refs accumulate in Map when conditions are deleted
- ❌ Memory leak: Map grows indefinitely
- ❌ No cleanup when conditions removed

**Fix Needed:**
```javascript
// Clean up refs when conditions are removed
useEffect(() => {
    const conditionIds = new Set(conditions.map(c => c.id));
    rowRefs.current.forEach((ref, id) => {
        if (!conditionIds.has(id)) {
            rowRefs.current.delete(id);
        }
    });
}, [conditions]);
```

---

### 5. **Race Conditions - Async State Updates**

#### ⚠️ **Debounced Conditions**

**Location:** `src/components/QueryBuilder/useQueryBuilder.js:95-96`

**Problem:**
```javascript
const debouncedConditions = useDebounce(conditions, 250);
const debouncedGroups = useDebounce(groups, 250);
```

**What Breaks:**
- ❌ If user changes conditions rapidly, debounced values can be stale
- ❌ SQL generation might use old conditions
- ❌ State inconsistency between `conditions` and `debouncedConditions`

**Example Break:**
```javascript
// User types quickly:
// Condition 1: "A" -> debounced waits
// Condition 1: "AB" -> debounced waits  
// Condition 1: "ABC" -> debounced fires with "ABC"
// But if user deletes condition before debounce fires, stale data used
```

---

### 6. **Invalid Group Structures**

#### ⚠️ **Group Validation Missing**

**Location:** `src/components/QueryBuilder/useQueryBuilder.js:218-256`

**Problem:**
```javascript
// No validation that groups are valid:
// - start < end
// - start >= 0
// - end < conditions.length
// - No overlapping groups (unless nested)
```

**What Breaks:**
- ❌ Groups with `start > end` create invalid SQL
- ❌ Groups referencing deleted conditions
- ❌ Overlapping groups that aren't properly nested

**Example Break:**
```javascript
// Invalid group:
{ start: 5, end: 3 } // start > end

// SQL generation will fail or produce wrong SQL
```

---

### 7. **SQL Injection via User Input**

#### ⚠️ **Unescaped User Values**

**Location:** `src/lib/utils/sqlGenerator.js:90-96`

**Problem:**
```javascript
const valuesArray = values
    .map(v => needsQuotes ? `'${v}'` : v)
    .join(', ');
```

**What Breaks:**
- ❌ If user enters `value'; DROP TABLE users; --`
- ❌ Basic string concatenation doesn't escape SQL
- ❌ Could break SQL syntax or enable injection

**Example Break:**
```javascript
// User enters: "test'; DROP TABLE users; --"
// Generated SQL: ... 'test'; DROP TABLE users; --'
// Breaks SQL syntax or worse
```

**Fix Needed:**
```javascript
// Proper escaping:
const escapeSqlString = (str) => str.replace(/'/g, "''");
const valuesArray = values
    .map(v => needsQuotes ? `'${escapeSqlString(String(v))}'` : v)
    .join(', ');
```

---

### 8. **Array Operations Without Bounds Checks**

#### ⚠️ **Array Access**

**Location:** Multiple locations

**Problems:**
```javascript
// useQueryBuilder.js:27
query += ` ${completedConditions[index - 1].grouping} `;
// What if index === 0? completedConditions[-1] is undefined

// useQueryBuilder.js:452
const start = Math.min(...selectedIndices);
// What if selectedIndices is empty? Math.min() returns Infinity
```

**What Breaks:**
- ❌ Accessing `array[-1]` returns `undefined`
- ❌ `Math.min()` on empty array returns `Infinity`
- ❌ Causes crashes or wrong behavior

---

### 9. **Date Parsing Failures**

#### ⚠️ **Date Format Assumptions**

**Location:** `src/lib/utils/sqlGenerator.js:49-66`

**Problem:**
```javascript
const dateParts = value.date.split('/');
if (dateParts.length === 3 && dateParts[2].length === 4) {
    formatted = `${dateParts[2]}-${dateParts[0].padStart(2, '0')}-${dateParts[1].padStart(2, '0')}`;
}
```

**What Breaks:**
- ❌ Assumes date format is `MM/DD/YYYY`
- ❌ No validation that parts are numbers
- ❌ If `value.date` is malformed, produces invalid SQL date
- ❌ Time parsing assumes `HH:MM AM/PM` format

**Example Break:**
```javascript
// value.date = "invalid-date"
// dateParts = ["invalid-date"]
// dateParts[2] is undefined, crashes or wrong format
```

---

### 10. **Performance Degradation**

#### ⚠️ **Large Arrays Without Optimization**

**Location:** Multiple filter/map operations

**Problem:**
```javascript
// Multiple filters on same array:
const complete = conditions.filter(isRowComplete);
const selected = conditions.filter(c => c.isSelected);
const incomplete = conditions.filter(c => !isRowComplete(c));
```

**What Breaks:**
- ❌ With 1000+ conditions, multiple filters are slow
- ❌ No memoization of filtered results
- ❌ Re-runs filters on every render

**Performance Impact:**
- ❌ UI becomes laggy with many conditions
- ❌ Typing becomes slow

---

## 🛡️ What's Protected (Already Handled)

### ✅ Protected Areas

1. **Row Completion Validation** ✅
   - `isRowComplete()` checks for null/undefined
   - Validates all required fields

2. **Save/Run Validation** ✅
   - Checks for incomplete rows
   - Validates filter name
   - Prevents invalid characters

3. **Group Validation** ✅
   - Checks minimum 2 conditions
   - Prevents overlapping groups
   - Limits maximum groups

4. **Number Range Validation** ✅
   - Clamps numbers to valid range
   - Shows error for invalid numbers

5. **MAX_CONDITIONS Limit** ✅
   - Prevents adding more than 100 conditions
   - Shows error message

---

## 🔧 Recommended Fixes (Priority Order)

### Critical (Fix Immediately)

1. **Add null checks in SQL generation**
   ```javascript
   if (!cond || !cond.value || cond.value === null) return '';
   ```

2. **Validate group indices**
   ```javascript
   if (group.start < 0 || group.end < 0 || group.start >= completedConditions.length) return;
   ```

3. **Fix Math.min on empty arrays**
   ```javascript
   if (selectedIndices.length === 0) return false;
   const start = Math.min(...selectedIndices);
   ```

4. **Escape SQL strings**
   ```javascript
   const escapeSql = (str) => String(str).replace(/'/g, "''");
   ```

### High Priority

5. **Clean up row refs**
   - Remove refs when conditions deleted

6. **Validate paste index**
   - Check bounds before pasting

7. **Fix date parsing**
   - Add validation and error handling

### Medium Priority

8. **Optimize array operations**
   - Memoize filtered results
   - Combine multiple filters

9. **Add error boundaries**
   - Wrap components in error boundaries
   - Catch and display errors gracefully

---

## 🧪 How to Test for Breakages

### Test Cases to Run

1. **Null/Undefined Tests:**
   ```javascript
   // Set condition.value = null
   // Set condition.operator = undefined
   // Set condition = null
   ```

2. **Edge Cases:**
   ```javascript
   // Empty conditions array
   // Groups with invalid indices
   // Paste at invalid index
   // Very large arrays (1000+)
   ```

3. **Invalid Data:**
   ```javascript
   // Malformed dates
   // SQL injection attempts
   // Special characters in values
   ```

4. **State Corruption:**
   ```javascript
   // Rapid add/delete operations
   // Paste during rapid changes
   // Delete conditions referenced by groups
   ```

---

## 📊 Risk Assessment

| Issue | Severity | Likelihood | Impact | Priority |
|-------|----------|------------|--------|----------|
| Null checks missing | 🔴 High | High | Crash | Fix Now |
| Group index validation | 🔴 High | Medium | Wrong SQL | Fix Now |
| SQL injection | 🔴 High | Low | Security | Fix Soon |
| Memory leaks | 🟡 Medium | Medium | Slow UI | Fix Soon |
| Race conditions | 🟡 Medium | Low | Wrong state | Monitor |
| Date parsing | 🟡 Medium | Medium | Invalid SQL | Fix Soon |
| Performance | 🟢 Low | Low | Slow UI | Optimize |

---

## ✅ Summary

**Current Protection:** Basic validation exists, but missing edge case handling

**Main Risks:**
1. Null/undefined values causing crashes
2. Invalid group indices
3. SQL injection (low risk but important)
4. Memory leaks from refs
5. Performance with large datasets

**Action Items:**
1. Add comprehensive null checks
2. Validate all array indices
3. Escape SQL strings properly
4. Clean up refs
5. Add error boundaries

**Status:** Code is functional but needs hardening for edge cases.

