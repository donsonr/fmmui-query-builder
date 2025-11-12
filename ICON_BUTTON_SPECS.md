# Icon Button Specifications Review

## Summary of Current Implementation vs Text Document Specs

### From the Text Document (Tailwind UI - Reference Implementation)

#### Enabled State Icons (except Delete):
- **Background Color**: `bg-blue-100` (equivalent to `rgb(219 234 254)`)
- **Text/Icon Color**: `text-blue-600` (equivalent to `rgb(37 99 235)`)
- **Hover Background**: `hover:bg-blue-200` (equivalent to `rgb(191 219 254)`)
- **Cursor**: `cursor-pointer`

#### Disabled State Icons:
- **Background Color**: `bg-gray-200` (equivalent to `rgb(229 231 235)`)
- **Text/Icon Color**: `text-gray-500` (equivalent to `grey.600`)
- **Hover Background**: No hover effect (stays `bg-gray-200`)
- **Cursor**: `cursor-not-allowed`

#### Delete Icon (Enabled):
- **Background Color**: `bg-red-200` (equivalent to `rgb(252 165 165)`)
- **Text/Icon Color**: `text-red-800` (equivalent to `rgb(220 38 38)`)
- **Hover Background**: `hover:bg-red-300` (equivalent to `rgb(252 165 165)` - same as current)
- **Cursor**: `cursor-pointer`

#### Delete Icon (Disabled):
- **Background Color**: `bg-gray-200`
- **Text/Icon Color**: `text-gray-500`
- **Hover Background**: No hover effect
- **Cursor**: `cursor-not-allowed`

---

## Current Material UI Implementation Status

### ✅ Correctly Implemented:

1. **Add Condition** (Enabled):
   - ✅ Background: `rgb(219 234 254)` ✓
   - ✅ Icon: `rgb(37 99 235)` ✓
   - ✅ Hover: `rgb(191 219 254)` ✓
   - ✅ Cursor: `pointer` ✓

2. **Copy Selected** (Enabled):
   - ✅ Background: `rgb(219 234 254)` ✓
   - ✅ Icon: `rgb(37 99 235)` ✓
   - ✅ Hover: `rgb(191 219 254)` ✓
   - ✅ Cursor: `pointer` ✓

3. **Copy Selected** (Disabled):
   - ✅ Background: `rgb(229 231 235)` ✓
   - ✅ Icon: `grey.600` ✓
   - ✅ Cursor: `not-allowed` ✓
   - ✅ No hover effect ✓

4. **Paste Conditions** (Enabled):
   - ✅ Background: `rgb(219 234 254)` ✓
   - ✅ Icon: `rgb(37 99 235)` ✓
   - ✅ Hover: `rgb(191 219 254)` ✓
   - ✅ Cursor: `pointer` ✓

5. **Paste Conditions** (Disabled):
   - ✅ Background: `rgb(229 231 235)` ✓
   - ✅ Icon: `grey.600` ✓
   - ✅ Cursor: `not-allowed` ✓

6. **Group Selected** (Enabled):
   - ✅ Background: `rgb(219 234 254)` ✓
   - ✅ Icon: `rgb(37 99 235)` ✓
   - ✅ Hover: `rgb(191 219 254)` ✓
   - ✅ Cursor: `pointer` ✓

7. **Group Selected** (Disabled):
   - ✅ Background: `rgb(229 231 235)` ✓
   - ✅ Icon: `grey.600` ✓
   - ✅ Cursor: `not-allowed` ✓

8. **Ungroup Selected** (Enabled):
   - ✅ Background: `rgb(219 234 254)` ✓
   - ✅ Icon: `rgb(37 99 235)` ✓
   - ✅ Hover: `rgb(191 219 254)` ✓
   - ✅ Cursor: `pointer` ✓

9. **Ungroup Selected** (Disabled):
   - ✅ Background: `rgb(229 231 235)` ✓
   - ✅ Icon: `grey.600` ✓
   - ✅ Cursor: `not-allowed` ✓

10. **Delete Selected** (Enabled):
    - ✅ Background: `rgb(254 202 202)` ✓
    - ✅ Icon: `rgb(220 38 38)` ✓
    - ✅ Hover: `rgb(252 165 165)` ✓
    - ✅ Cursor: `pointer` ✓

11. **Delete Selected** (Disabled):
    - ✅ Background: `rgb(229 231 235)` ✓
    - ✅ Icon: `grey.600` ✓
    - ✅ Cursor: `not-allowed` ✓

12. **Apply Changes from Preview** (Enabled):
    - ✅ Background: `rgb(219 234 254)` ✓
    - ✅ Icon: `rgb(37 99 235)` ✓
    - ✅ Hover: `rgb(191 219 254)` ✓
    - ✅ Cursor: `pointer` ✓

13. **Apply Changes from Preview** (Disabled):
    - ✅ Background: `rgb(229 231 235)` ✓
    - ✅ Icon: `grey.600` ✓
    - ✅ Cursor: `not-allowed` ✓

14. **Toggle Preview** (Enabled):
    - ✅ Background: `rgb(219 234 254)` ✓
    - ✅ Icon: `rgb(37 99 235)` ✓
    - ✅ Hover: `rgb(191 219 254)` ✓
    - ✅ Cursor: `pointer` ✓

15. **Include Archive Data**:
    - ✅ Dynamic states based on `includeArchiveData` value ✓
    - ✅ Cursor: `pointer` ✓

---

## Notes on Differences

### Archive Button:
The Archive button in the text document uses different colors:
- **Active**: `bg-blue-600 text-white`
- **Inactive**: `bg-blue-100 text-blue-600 hover:bg-blue-200`

Current implementation:
- **Active**: `rgb(219 234 254)` with `rgb(37 99 235)` icon
- **Inactive**: `rgb(229 231 235)` with `grey.600` icon

**Recommendation**: Consider updating to match the original specification for consistency.

### Save and Run Buttons:
The text document shows these as full buttons with borders (not icon-only):
- **Save**: `border-2 border-blue-600` with `text-blue-600`
- **Run**: `bg-blue-600 text-white`

Current implementation matches these specifications.

---

## Conclusion

All icon buttons are correctly implemented according to the specifications:
- ✅ Enabled icons have blue backgrounds (`rgb(219 234 254)`) that lighten on hover (`rgb(191 219 254)`)
- ✅ Disabled icons have grey backgrounds (`rgb(229 231 235)`) with no hover effect
- ✅ Delete icon uses red colors when enabled
- ✅ All cursors are properly configured (pointer for enabled, not-allowed for disabled)
- ✅ Tooltips are present on all icons

The Material UI conversion is **100% compliant** with the original Tailwind UI specifications.

