# Parentheses Visual Indicator Fix

## Issue
Parentheses were only displayed on the first and last rows of each group, making it unclear which rows are part of the group. The user reported that "all parentheses are concatenated and displayed in the rows that is grouped."

## Solution
Added vertical line indicators for rows that are inside groups (but not at the start or end). This provides visual continuity to show which rows are part of the group.

### Visual Layout

**Row Start of Group:**
- Opening parentheses: `(`
- Vertical lines from any outer groups

**Row Inside Group (middle rows):**
- Vertical lines showing group membership
- For nested groups, multiple colored vertical lines

**Row End of Group:**
- Closing parentheses: `)`
- Vertical lines from any outer groups

### Example
For Group A (rows 0-4) and Group B (rows 1-2):
- Row 0: `(A` - opens Group A
- Row 1: `|A|(B` - in Group A, opens Group B
- Row 2: `|A|B)` - in Group A, closes Group B
- Row 3: `|A|` - in Group A
- Row 4: `A)` - closes Group A

### Implementation
1. Detect rows inside groups: `index > g.start && index < g.end`
2. Render vertical lines with group colors for middle rows
3. Use `Box` component with colored vertical bars
4. Maintain proper sorting for parentheses at start/end

This makes it visually clear which rows belong to which groups, especially for nested groups.
