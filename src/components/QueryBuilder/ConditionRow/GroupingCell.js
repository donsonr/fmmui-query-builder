import React, { useCallback } from 'react';
import { TableCell, ToggleButtonGroup, ToggleButton } from '@mui/material';

const GroupingCell = ({ condition, handlers }) => {
  const handleChange = useCallback((e, newVal) => {
    if (newVal !== null) {
      handlers.handleConditionChange(condition.id, 'grouping', newVal);
    }
  }, [handlers, condition.id]);

  return (
    <TableCell sx={{ bgcolor: 'inherit' }}>
      <ToggleButtonGroup
        value={condition.grouping}
        exclusive
        onChange={handleChange}
        disabled={!handlers.isRowComplete(condition) || handlers.isLastCompleteRow(condition, handlers.conditions)}
        size="small"
        fullWidth
        color="primary"
        role="radiogroup"
        aria-label="Select grouping logic"
        aria-disabled={!handlers.isRowComplete(condition) || handlers.isLastCompleteRow(condition, handlers.conditions)}
      >
        <ToggleButton 
          value="AND" 
          sx={{ flex: 1 }} 
          aria-label="AND grouping"
          aria-pressed={condition.grouping === 'AND'}
          role="radio"
        >
          AND
        </ToggleButton>
        <ToggleButton 
          value="OR" 
          sx={{ flex: 1 }} 
          aria-label="OR grouping"
          aria-pressed={condition.grouping === 'OR'}
          role="radio"
        >
          OR
        </ToggleButton>
      </ToggleButtonGroup>
    </TableCell>
  );
};

export default React.memo(GroupingCell);

