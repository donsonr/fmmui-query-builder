import React from 'react';
import { TableHead, TableRow, TableCell } from '@mui/material';

const TableHeader = () => {
  return (
    <TableHead>
      <TableRow sx={{ '& th': { padding: '8px 4px' } }}>
        <TableCell 
          component="th"
          scope="col"
          width="5%" 
          align="center"
          sx={{ 
            textTransform: 'uppercase', 
            fontSize: '0.625rem', // 10px
            fontWeight: 500, 
            fontWeight: 600, 
            color: 'grey.600' 
          }}
        >
          Select
        </TableCell>
        <TableCell 
          component="th"
          scope="col"
          width="5%" 
          align="center"
          sx={{ 
            textTransform: 'uppercase', 
            fontSize: '0.625rem', // 10px
            fontWeight: 500, 
            fontWeight: 600, 
            color: 'grey.600' 
          }}
        >
          Group
        </TableCell>
        <TableCell 
          component="th"
          scope="col"
          width="12%"
          sx={{ 
            textTransform: 'uppercase', 
            fontSize: '0.625rem', // 10px
            fontWeight: 500, 
            fontWeight: 600, 
            color: 'grey.600' 
          }}
        >
          Object
        </TableCell>
        <TableCell 
          component="th"
          scope="col"
          width="13%"
          sx={{ 
            textTransform: 'uppercase', 
            fontSize: '0.625rem', // 10px
            fontWeight: 500, 
            fontWeight: 600, 
            color: 'grey.600' 
          }}
        >
          Field
        </TableCell>
        <TableCell 
          component="th"
          scope="col"
          width="11%"
          sx={{ 
            textTransform: 'uppercase', 
            fontSize: '0.625rem', // 10px
            fontWeight: 500, 
            fontWeight: 600, 
            color: 'grey.600' 
          }}
        >
          Operator
        </TableCell>
        <TableCell 
          component="th"
          scope="col"
          width="50%"
          sx={{ 
            textTransform: 'uppercase', 
            fontSize: '0.625rem', // 10px
            fontWeight: 500, 
            fontWeight: 600, 
            color: 'grey.600' 
          }}
        >
          Value
        </TableCell>
        <TableCell 
          component="th"
          scope="col"
          width="8%"
          sx={{ 
            textTransform: 'uppercase', 
            fontSize: '0.625rem', // 10px
            fontWeight: 500, 
            fontWeight: 600, 
            color: 'grey.600' 
          }}
        >
          And/Or
        </TableCell>
      </TableRow>
    </TableHead>
  );
};

export default TableHeader;

