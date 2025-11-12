import React from 'react';
import { Paper, ToggleButtonGroup, ToggleButton } from '@mui/material';

const IsNullValueInput = ({ value, onChange, disabled }) => {
  return (
    <Paper 
      elevation={0} 
      sx={{ 
        bgcolor: 'grey.200', 
        p: 0.5, 
        borderRadius: 1,
        opacity: disabled ? 0.5 : 1,
        width: '100%',
      }}
    >
      <ToggleButtonGroup
        value={value || 'Yes'}
        exclusive
        onChange={(e, newValue) => {
          if (newValue !== null) {
            onChange(newValue);
          }
        }}
        disabled={disabled}
        fullWidth
        size="small"
        aria-label="Is Null selection"
        aria-disabled={disabled}
        sx={{
          width: '100%',
          '& .MuiToggleButton-root': {
            bgcolor: 'rgb(229 231 235)', // grey-200 for unselected
            color: 'rgb(107 114 128)', // grey-500 for unselected text
            flex: 1,
            '&:focus-visible': {
              outline: '2px solid rgb(37 99 235)',
              outlineOffset: '2px',
            },
            '&.Mui-selected': {
              bgcolor: 'rgb(239 246 255)', // bg-blue-50
              color: 'rgb(37 99 235)', // text-blue-600
              '&:hover': {
                bgcolor: 'rgb(191 219 254)', // bg-blue-200
              },
            },
            '&:hover:not(.Mui-selected)': {
              bgcolor: 'rgb(209 213 219)', // grey-300 on hover for unselected
            },
          },
        }}
      >
        <ToggleButton value="Yes" sx={{ flex: 1 }} aria-label="Yes">Yes</ToggleButton>
        <ToggleButton value="No" sx={{ flex: 1 }} aria-label="No">No</ToggleButton>
      </ToggleButtonGroup>
    </Paper>
  );
};

export default IsNullValueInput;
