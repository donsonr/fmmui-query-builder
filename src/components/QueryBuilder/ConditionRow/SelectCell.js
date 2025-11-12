import React, { useCallback } from 'react';
import { TableCell, Checkbox } from '@mui/material';

const SelectCell = ({ condition, handlers }) => {
  const handleChange = useCallback((e) => {
    handlers.handleConditionChange(condition.id, 'isSelected', e.target.checked)
  }, [handlers, condition.id]);

  return (
    <TableCell align="center" sx={{ bgcolor: 'inherit' }}>
      <Checkbox
        checked={condition.isSelected}
        onChange={handleChange}
        disabled={!handlers.isRowComplete(condition)}
        size="small"
        color="primary"
        aria-label={`Select row ${condition.id}`}
        aria-checked={condition.isSelected}
        aria-disabled={!handlers.isRowComplete(condition)}
        inputProps={{
          'aria-labelledby': `row-${condition.id}-select`,
          role: 'checkbox'
        }}
      />
    </TableCell>
  );
};

export default React.memo(SelectCell);

