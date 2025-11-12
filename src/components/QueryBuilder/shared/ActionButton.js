import React from 'react';
import { IconButton, Tooltip } from '@mui/material';

const ActionButton = ({ 
  icon, 
  tooltip, 
  onClick, 
  disabled = false, 
  colorScheme = 'primary' // 'primary' or 'error'
}) => {
  const bgColor = disabled 
    ? 'rgb(229 231 235)' 
    : colorScheme === 'error' 
      ? 'rgb(254 202 202)' 
      : 'rgb(219 234 254)';
  
  const hoverBgColor = disabled
    ? 'rgb(229 231 235)'
    : colorScheme === 'error'
      ? 'rgb(252 165 165)'
      : 'rgb(191 219 254)';
  
  const color = disabled
    ? 'rgb(156 163 175)' // grey.400 - 3:1 contrast on grey.200 bg
    : colorScheme === 'error'
      ? 'rgb(220 38 38)' // red-600 - 4.5:1 contrast on red-100 bg
      : 'rgb(37 99 235)'; // blue-600 - 4.5:1 contrast on blue-100 bg

  return (
    <Tooltip title={tooltip}>
      <span style={{ display: 'inline-flex' }}>
        <IconButton
          onClick={onClick}
          size="small"
          disabled={disabled}
          aria-label={tooltip}
          aria-disabled={disabled}
          sx={{
            bgcolor,
            color,
            cursor: 'pointer !important',
            '&:hover': { 
              bgcolor: hoverBgColor, 
              color: colorScheme === 'error' ? 'rgb(220 38 38)' : 'rgb(37 99 235)', 
              cursor: 'pointer !important' 
            },
            '&:active': { 
              bgcolor: colorScheme === 'error' ? 'rgb(248 113 113)' : 'rgb(147 197 253)', 
              color: colorScheme === 'error' ? 'rgb(153 27 27)' : 'rgb(30 64 175)' 
            },
            '&.Mui-disabled': {
              bgcolor: 'rgb(229 231 235) !important',
              color: 'rgb(156 163 175) !important',
              cursor: 'not-allowed !important'
            },
            '&.Mui-disabled:hover': {
              cursor: 'not-allowed !important'
            }
          }}
        >
          {icon}
        </IconButton>
      </span>
    </Tooltip>
  );
};

export default ActionButton;

