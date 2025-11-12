# Parentheses Display Fix

## Issue
The display for parentheses was varying depending on the order of group creation.

## Solution
Updated the sorting logic in `renderParentheses` to ensure consistent display:

### Sorting Logic

**Opening Parentheses:**
1. Sort by span size (larger groups first)
2. If same size, sort by color (consistent order)
3. If no color, fall back to end index

**Closing Parentheses:**
1. Sort by span size (larger groups first)
2. If same size, reverse sort by color (to match proper nesting)
3. If no color, fall back to start index (descending)

### Result
- Outer groups always render outside inner groups
- Consistent visual ordering regardless of creation order
- Proper nesting display: `((` for outer then inner groups on open, `))` for outer then inner on close

### Example
If Group A (rows 0-4) and Group B (rows 1-2) both start on row 1:
- Opening: `(Group A` then `(Group B` - outer group first
- Closing: `)Group B` then `)Group A` - inner group first

This ensures visual clarity and matches SQL generation logic.
