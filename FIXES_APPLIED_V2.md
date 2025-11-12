# Fixes Applied - Version 2

**Date:** December 2024  
**Changes:** Field length limits and paste row visibility improvements

---

## Changes Applied

### 1. Text Field Max Value Length ✅
**Issue:** Text fields allowed 10,000 characters  
**Fix:** Changed to 255 characters

**Files Modified:**
- `src/lib/constants/config.js`
  - Changed `MAX_STRING_VALUE_LENGTH` from `10000` to `255`
- `src/components/QueryBuilder/ConditionRow/ValueCell.js`
  - Already uses `MAX_STRING_VALUE_LENGTH` constant (no change needed)
- `src/components/QueryBuilder/__tests__/security.test.js`
  - Updated test to use imported constant instead of hardcoded value

---

### 2. Filter Name Max Length ✅
**Issue:** Filter name allowed 255 characters  
**Fix:** Changed to 60 characters

**Files Modified:**
- `src/lib/constants/config.js`
  - Changed `MAX_FILTER_NAME_LENGTH` from `255` to `60`
- `src/components/QueryBuilder/Footer/FooterSection.js`
  - Already uses `MAX_FILTER_NAME_LENGTH` constant (no change needed)
- `src/components/QueryBuilder/__tests__/security.test.js`
  - Updated test to use imported constant instead of hardcoded value

---

### 3. Paste Row Visibility in Long Tables ✅
**Issue:** Copy notification appears but "Paste Row" location not always visible in long tables  
**Fix:** Auto-scroll to first paste row when copy happens

**Files Modified:**
- `src/components/QueryBuilder/useQueryBuilder.js`
  - Modified `handleCopySelected` to set `hoveredPasteIndex` to `0` when copy happens
  - This makes the first paste row visible immediately

- `src/components/QueryBuilder/ConditionsTable/ConditionsTable.js`
  - Added `useEffect` hook to scroll to first paste row when `canPaste` becomes true and `hoveredPasteIndex` is `0`
  - Scrolls within the Paper container (table scroll area)
  - Uses smooth scrolling behavior
  - Only scrolls if paste row is not already visible in viewport

- `src/components/QueryBuilder/PasteRow.js`
  - Added `data-paste-row-index` attribute to TableRow for easy DOM querying
  - Allows ConditionsTable to find and scroll to paste rows

---

## Implementation Details

### Paste Row Scrolling Logic
1. When user clicks "Copy" button:
   - `handleCopySelected` sets `hoveredPasteIndex` to `0`
   - This makes the first paste row visible

2. In `ConditionsTable` component:
   - `useEffect` watches for `canPaste` and `hoveredPasteIndex === 0`
   - When copy happens, it finds the first paste row using `data-paste-row-index="0"`
   - Calculates if paste row is visible in the scrollable container
   - Scrolls smoothly to make paste row visible if needed

3. Scrolling behavior:
   - Only scrolls within the Paper container (not the entire page)
   - Uses smooth scrolling animation
   - Adds 20px offset for better visibility
   - Only scrolls if paste row is not already in viewport

---

## Testing

### Manual Testing Required
1. **Text Field Length:**
   - Try entering more than 255 characters in a text value field
   - Verify input stops at 255 characters
   - Verify error message appears

2. **Filter Name Length:**
   - Try entering more than 60 characters in filter name field
   - Verify input stops at 60 characters
   - Verify error message appears

3. **Paste Row Visibility:**
   - Create a table with many conditions (10+ rows)
   - Scroll down so first row is not visible
   - Select one or more conditions
   - Click "Copy" button
   - Verify copy notification appears
   - Verify first paste row becomes visible and table scrolls to show it
   - Verify smooth scrolling animation

---

## Build Status

✅ **Production Build Successful**
- Bundle size: 521 KiB
- Build completed without errors
- All changes compiled successfully

---

## Deployment

Changes are ready for deployment. After testing, deploy using:
```bash
npm run build
firebase deploy --only hosting
```

---

**End of Fixes Applied - Version 2**

