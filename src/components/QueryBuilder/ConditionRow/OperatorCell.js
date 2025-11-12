import React, { useCallback } from 'react';
import { TableCell, Select, MenuItem } from '@mui/material';

const OperatorCell = ({ condition, isEnabled, handlers, availableOperators }) => {
  // Default operators if none provided or array is empty
  const operators = availableOperators && availableOperators.length > 0 
    ? availableOperators 
    : ['=', 'contains', 'is null'];
  
  // Debug: Check if current operator exists in the operators array
  const currentOperatorValid = operators.includes(condition.operator);
  
  const handleChange = useCallback((e) => {
    handlers.handleConditionChange(condition.id, 'operator', e.target.value)
  }, [handlers, condition.id]);

  return (
    <TableCell sx={{ bgcolor: 'inherit' }}>
      <Select
        value={currentOperatorValid ? condition.operator : ''}
        onChange={handleChange}
        disabled={!isEnabled || !condition.column}
        size="small"
        fullWidth
        color="primary"
        aria-label="Select operator"
        aria-disabled={!isEnabled || !condition.column}
        aria-haspopup="listbox"
        role="combobox"
        sx={{
          '& .MuiOutlinedInput-root': {
            '&:hover': {
              bgcolor: 'rgb(239 246 255)', // Tailwind bg-blue-50 on hover
            },
          },
          '& .MuiSelect-select': {
            bgcolor: 'transparent',
          },
        }}
      >
        {operators.map(op => (
          <MenuItem key={op} value={op}>
            {op.replace(/\w\S*/g, (txt) => 
              txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase()
            )}
          </MenuItem>
        ))}
      </Select>
    </TableCell>
  );
};

export default React.memo(OperatorCell);

