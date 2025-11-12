# Tailwind to Material UI Conversion Map

## Quick Reference for Converting Classes

### Layout & Spacing

| Tailwind | Material UI Sx | Example |
|----------|---------------|---------|
| `p-4` | `p: 2` | `padding: 16px` |
| `px-3 py-2` | `px: 3, py: 2` | Horizontal & vertical padding |
| `gap-2` | `gap: 2` | Gap between items |
| `flex items-center` | `display: 'flex', alignItems: 'center'` | Flexbox centering |
| `flex justify-between` | `justifyContent: 'space-between'` | Space between |

### Colors & Backgrounds

| Tailwind | Material UI Sx | Example |
|----------|---------------|---------|
| `bg-blue-600` | `bgcolor: 'primary.main'` | Primary background |
| `bg-gray-100` | `bgcolor: 'grey.100'` | Grey background |
| `text-blue-600` | `color: 'primary.main'` | Primary text |
| `text-white` | `color: 'white'` | White text |
| `text-gray-700` | `color: 'text.secondary'` | Secondary text |

### Borders & Radius

| Tailwind | Material UI Sx | Example |
|----------|---------------|---------|
| `border border-gray-300` | `border: '1px solid', borderColor: 'grey.300'` | Border |
| `rounded-lg` | `borderRadius: 1` | 8px radius |
| `rounded-md` | `borderRadius: 0.5` | 4px radius |
| `rounded-full` | `borderRadius: '50%'` | Circle |

### Components

| Tailwind Element | Material UI Component |
|-----------------|---------------------|
| `<div className="p-4 bg-white">` | `<Paper elevation={0} sx={{ p: 2 }}>` |
| `<button className="px-4 py-2 bg-blue-600">` | `<Button variant="contained" color="primary">` |
| `<button className="px-4 py-2 border">` | `<Button variant="outlined">` |
| `<input className="border rounded-lg">` | `<TextField variant="outlined">` |
| `<input type="checkbox">` | `<Checkbox />` |
| `<select className="border">` | `<Select><MenuItem>` |
| `<table>` | `<Table><TableBody><TableCell>` |
| `<svg>` | `<IconButton><AddIcon />` |

### Shadow & Elevation

| Tailwind | Material UI | Example |
|----------|-------------|---------|
| `shadow-lg` | `elevation={3}` | Higher elevation |
| `shadow-md` | `elevation={2}` | Medium elevation |
| `shadow-sm` | `elevation={1}` | Lower elevation |
| `shadow-none` | `elevation={0}` | No shadow |

### Responsive

| Tailwind | Material UI | Example |
|----------|-------------|---------|
| `hidden sm:block` | `display: { xs: 'none', sm: 'block' }` | Show on sm+ |
| `flex-col sm:flex-row` | `flexDirection: { xs: 'column', sm: 'row' }` | Responsive direction |

### State Modifiers

| Tailwind | Material UI Sx | Example |
|----------|---------------|---------|
| `hover:bg-blue-100` | `'&:hover': { bgcolor: 'primary.light' }` | Hover state |
| `disabled:opacity-50` | Use MUI `disabled` prop | Disabled state |
| `focus:ring-2 focus:ring-blue-500` | `'&:focus': { outline: '2px solid', outlineColor: 'primary.main' }` | Focus state |

## Common Patterns

### Card/Paper
```jsx
// Tailwind
<div className="bg-white p-4 rounded-lg shadow-lg">
  Content
</div>

// Material UI
<Paper elevation={3} sx={{ p: 2, borderRadius: 1 }}>
  Content
</Paper>
```

### Button
```jsx
// Tailwind
<button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
  Click
</button>

// Material UI
<Button variant="contained" color="primary">
  Click
</Button>
```

### Input
```jsx
// Tailwind
<input className="w-full px-3 py-2 border border-gray-300 rounded-lg" />

// Material UI
<TextField variant="outlined" fullWidth />
```

### Flexbox Layout
```jsx
// Tailwind
<div className="flex items-center justify-between gap-2">
  Left
  Right
</div>

// Material UI
<Stack direction="row" justifyContent="space-between" spacing={2} alignItems="center">
  Left
  Right
</Stack>
```

### Grid
```jsx
// Tailwind
<div className="grid grid-cols-3 gap-4">
  <div>1</div>
  <div>2</div>
  <div>3</div>
</div>

// Material UI
<Grid container spacing={2}>
  <Grid item xs={4}>1</Grid>
  <Grid item xs={4}>2</Grid>
  <Grid item xs={4}>3</Grid>
</Grid>
```

## Sx Prop Cheat Sheet

### Spacing Scale (8px base)
- `p: 1` = 8px
- `p: 2` = 16px
- `p: 3` = 24px
- `px: 2` = 16px horizontal
- `py: 1` = 8px vertical
- `gap: 2` = 16px gap
- `spacing: 2` = 16px in Stack/Grid

### Border Radius
- `borderRadius: 0` = 0px
- `borderRadius: 0.5` = 4px
- `borderRadius: 1` = 8px
- `borderRadius: 2` = 16px
- `borderRadius: '50%'` = Circle

### Colors
- `bgcolor: 'primary.main'`
- `bgcolor: 'secondary.main'`
- `bgcolor: 'error.main'`
- `bgcolor: 'grey.100'`
- `color: 'text.primary'`
- `color: 'text.secondary'`
