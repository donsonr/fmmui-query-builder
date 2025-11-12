# Font Family Check Report

## Current Font Configuration

### Theme Configuration (src/theme.js)
```javascript
typography: {
  fontFamily: 'Roboto, Arial, sans-serif',
  button: {
    textTransform: 'none',
  },
},
```

## Font Family Usage Across Components

### ✅ Components Using Theme Font (Roboto, Arial, sans-serif)

1. **Typography Components**
   - `Typography variant="h4"` - Main heading
   - `Typography variant="subtitle2"` - Section headers
   - All Typography components inherit theme font

2. **Material UI Components (All inherit from theme)**
   - `TextField` - SearchableDropdown, DateTimePicker, QueryBuilder
   - `Button` - All button components
   - `IconButton` - All icon buttons
   - `Select` - Operator selectors
   - `MenuItem` - Dropdown menus
   - `Checkbox` - Selection checkboxes
   - `Chip` - Parentheses display
   - `ToggleButtonGroup` - AND/OR selectors
   - `Alert` - Error and success messages
   - `Tooltip` - All tooltips
   - `Paper` - Containers
   - `Stack` - Layout containers
   - `Table` components - Table headers and cells
   - `Autocomplete` - Dropdown components

3. **Custom Components**
   - `SearchableDropdown` - Uses Material UI TextField
   - `HierarchicalDropdown` - Uses Material UI Autocomplete
   - `MultiSelectDropdown` - Uses Material UI Autocomplete
   - `IsNullValueInput` - Uses Material UI ToggleButtonGroup
   - `DateRangeInput` - Uses Material UI Select and TextField
   - `DateTimePicker` - Uses Material UI TextField
   - `DateTimeRangeInput` - Uses Material UI components
   - `ConditionRow` - All Material UI components
   - `PasteRow` - Uses inline text styling

4. **Special Cases**
   - SQL Preview textarea - Uses monospace font explicitly via `sx` prop

## Font Style Specifications

### Default Font
- **Family**: Roboto, Arial, sans-serif
- **Size**: Inherited from Material UI theme (typically 14px base)
- **Weight**: Normal (400) for most text

### Button Fonts
- **Family**: Roboto, Arial, sans-serif
- **Transform**: None (textTransform: 'none' in theme)

### SQL Preview Font
- **Family**: Monospace (explicitly set in QueryBuilder.js)
- **Usage**: SQL query display textarea

### "Paste Here" Button Font
- **Family**: Roboto, Arial, sans-serif (inherited from Material UI)
- **Size**: 0.875rem (14px)
- **Weight**: 500 (medium)

## Font Consistency Status

### ✅ All Components Use Consistent Font
All Material UI components automatically inherit the theme's font family (`Roboto, Arial, sans-serif`). No explicit font declarations are needed in individual components because:

1. Theme is applied at App level via `ThemeProvider`
2. All Material UI components respect theme typography settings
3. Custom styling via `sx` prop maintains inheritance unless overridden
4. SQL preview is the only exception with monospace font for code readability

## Recommendations

### Current Implementation is Correct
- All components properly inherit Roboto font from theme
- No changes needed
- Font is consistent across all UI elements
- Only SQL preview uses monospace for better code readability

## Font Loading

### Google Fonts Link
The Roboto font is loaded from Google Fonts in `public/index.html`:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Roboto:300,400,500,700&display=swap" />
```

This ensures the Roboto font family is available throughout the application.

