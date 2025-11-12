import React, { useCallback } from 'react';
import { TableCell } from '@mui/material';
import SearchableDropdown from '../../Dropdowns/SearchableDropdown';

const ObjectCell = ({ condition, isEnabled, handlers }) => {
  return (
    <TableCell sx={{ bgcolor: 'inherit' }}>
      <SearchableDropdown
        options={Object.keys(handlers.mockSchema)}
        value={condition.object}
        onChange={useCallback((value) => handlers.handleConditionChange(condition.id, 'object', value), [handlers, condition.id])}
        placeholder="Table"
        disabled={!isEnabled}
      />
    </TableCell>
  );
};

export default React.memo(ObjectCell);

