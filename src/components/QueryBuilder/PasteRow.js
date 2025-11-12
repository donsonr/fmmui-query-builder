import React from 'react';
import { TableRow, TableCell, Box } from '@mui/material';
import { ContentPaste } from '@mui/icons-material';

const PasteRow = ({ index, onPaste, isVisible, onHover, canPaste }) => {
  if (!canPaste) return null;

  return (
    <TableRow 
      data-paste-row-index={index}
      onMouseEnter={() => onHover(index)} 
      onMouseLeave={() => onHover(null)} 
      sx={{ height: 16 }}
    >
      <TableCell colSpan={7} sx={{ p: 0, border: 'none', position: 'relative' }}>
        {isVisible && (
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              my: -2,
              zIndex: 10
            }}
          >
            <Box
              sx={{
                width: '100%',
                borderTop: '2px dashed',
                borderColor: 'primary.main',
                position: 'absolute',
                top: '50%'
              }}
            />
            <Box
              role="button"
              tabIndex={0}
              aria-label={`Paste at position ${index}`}
              sx={{
                position: 'relative',
                zIndex: 11,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1,
                bgcolor: 'rgb(219 234 254)',
                color: 'rgb(37 99 235)',
                px: 2,
                py: 1,
                borderRadius: '20px',
                boxShadow: 3,
                border: '1px solid',
                borderColor: 'rgb(147 197 253)',
                cursor: 'pointer !important',
                outline: 'none',
                '&:focus': {
                  outline: '2px solid',
                  outlineColor: 'rgb(37 99 235)',
                  outlineOffset: '2px'
                },
                '&:hover': {
                  bgcolor: 'rgb(191 219 254)',
                  color: 'rgb(37 99 235)',
                  cursor: 'pointer !important'
                },
                '&:active': {
                  bgcolor: 'rgb(147 197 253)',
                  color: 'rgb(30 64 175)'
                }
              }}
              onClick={() => onPaste(index)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onPaste(index);
                }
              }}
            >
              <ContentPaste sx={{ fontSize: 18, color: 'inherit' }} />
              <span style={{ fontSize: '0.625rem', fontWeight: 500, color: 'inherit' }}>Paste Here</span>
            </Box>
          </Box>
        )}
      </TableCell>
    </TableRow>
  );
};

export default PasteRow;

