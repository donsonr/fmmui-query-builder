# Mock Data Summary - Material UI Query Builder

## Overview
All mock data has been successfully extracted from the Tailwind version (New Text Document.txt) and integrated into the Material UI version.

## Data Structure

### 1. Hierarchical Schema (`src/lib/constants/schema.js`)
Defines nested object/field relationships:

```javascript
mockHierarchicalSchema = {
  'Users': {
    'User Details': {
      'Identity': { fields: ['Id', 'Name', 'Email'] },
      'Timestamps': { fields: ['Created At'] }
    }
  },
  'Products': { ... },
  'Orders': { ... },
  'Interaction': { ... },
  'Tickets': { ... }
}
```

### 2. Operator Mappings (`src/lib/constants/operators.js`)
- `operatorMap`: Maps field types to available operators
- `mockSchemaTypes`: Maps field keys to types (text, number, date, dropdown)
- `fieldSpecificOptions`: Dropdown options for specific fields
- `operatorSqlMap`: Maps display operators to SQL operators

### 3. Configuration (`src/lib/constants/config.js`)
- `parenColors`: Array of colors for parentheses
- `MAX_CONDITIONS`: Maximum allowed conditions (100)

### 4. Utility Functions
- **Date Helpers** (`src/lib/utils/dateHelpers.js`): `calculateDateRange`, `convertTo24Hour`, `convertTo12Hour`
- **SQL Helpers** (`src/lib/utils/sqlHelpers.js`): `isRowComplete`, `quoteIdentifier`
- **SQL Generator** (`src/lib/utils/sqlGenerator.js`): `generateSql`
- **Hierarchy Helpers** (`src/lib/utils/hierarchyHelpers.js`): `flattenSchemaForSearch`

### 5. Initial Mock Conditions
Set in `src/components/QueryBuilder/useQueryBuilder.js` lines 21-29:

```javascript
defaultInitialConditions = [
  { id: getUniqueId(), object: 'Tickets', column: 'Priority', operator: 'IN', value: ['High', 'Medium'], grouping: 'AND', isSelected: false },
  { id: getUniqueId(), object: 'Tickets', column: 'Creation Date', operator: 'between', value: { start: { date: '10/01/2025', time: null }, end: { date: '10/31/2025', time: null } }, grouping: 'AND', isSelected: false },
  { id: getUniqueId(), object: 'Users', column: 'Created At', operator: 'on or after', value: { date: '10/15/2025', time: '12:00 AM' }, grouping: 'AND', isSelected: false },
  { id: getUniqueId(), object: 'Orders', column: 'Order Date', operator: 'in', value: { period: 'Current', n: 1, unit: 'Days' }, grouping: 'OR', isSelected: false },
  { id: getUniqueId(), object: 'Tickets', column: 'Resolution Date', operator: 'is null', value: 'Yes', grouping: 'AND', isSelected: false },
  { id: getUniqueId(), object: 'Products', column: 'Product Name', operator: 'is null', value: 'No', grouping: 'AND', isSelected: false },
  { id: getUniqueId(), object: '', column: '', operator: '=', value: '', grouping: 'AND', isSelected: false },
]
```

## Status
✅ All mock data has been successfully extracted and is being used in the Material UI implementation.

