import React from 'react';
import { TableCell } from '@mui/material';

const GroupCell = ({ condition, index, handlers }) => {
  return (
    <TableCell align="center" sx={{ fontWeight: 'bold', bgcolor: 'inherit' }}>
      {handlers.renderParentheses(index)}
    </TableCell>
  );
};

export default React.memo(GroupCell);

