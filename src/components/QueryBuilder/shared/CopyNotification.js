import React from 'react';
import { Box } from '@mui/material';

const CopyNotification = ({ notification }) => {
  if (!notification) return null;

  return (
    <Box
      role="status"
      aria-live="polite"
      sx={{
        bgcolor: 'rgb(240 253 244)', // bg-green-50
        color: 'rgb(20 83 45)', // text-green-900 - 4.5:1 contrast ratio
        py: 0.5,
        px: 1,
        borderRadius: 1,
        fontSize: '0.625rem', // 10px
        fontWeight: 600,
        whiteSpace: 'nowrap',
      }}
    >
      {notification}
    </Box>
  );
};

export default CopyNotification;

