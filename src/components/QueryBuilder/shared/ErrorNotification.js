import React from 'react';
import { Box, Tooltip } from '@mui/material';

const ErrorNotification = ({ error }) => {
  if (!error) return null;

  return (
    <Tooltip title={error} placement="bottom">
      <Box
        role="alert"
        aria-live="polite"
        sx={{
          bgcolor: 'rgb(254 226 226)', // bg-red-100
          color: 'rgb(185 28 28)', // text-red-700 - 4.5:1 contrast ratio
          py: 0.5,
          px: 1,
          borderRadius: 1,
          fontSize: '0.625rem', // 10px
          flex: 1,
          minWidth: 0,
          display: 'flex',
          alignItems: 'center',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          cursor: 'pointer',
        }}
      >
        <Box
          component="span"
          sx={{
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            fontWeight: 600,
          }}
        >
          {error}
        </Box>
      </Box>
    </Tooltip>
  );
};

export default ErrorNotification;

