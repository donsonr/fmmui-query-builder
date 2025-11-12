import React, { useEffect, useRef } from 'react';
import { Stack, TextField, Button, Dialog, DialogTitle, DialogContent, Box, Popover } from '@mui/material';
import { Save, PlayArrow, Visibility, Close } from '@mui/icons-material';
import { MAX_FILTER_NAME_LENGTH } from '../../../lib/constants/config';

const FooterSection = ({ handlers }) => {
  const [isPreviewDialogOpen, setIsPreviewDialogOpen] = React.useState(false);
  const [anchorEl, setAnchorEl] = React.useState(null);
  const textFieldRef = React.useRef(null);
  const filterPreviewButtonRef = React.useRef(null);
  const previewContentRef = React.useRef(null);
  const previousFocusRef = React.useRef(null);
  
  const handlePopoverEntering = React.useCallback((node) => {
    try {
      // Material UI will automatically position the popover's bottom-right
      // at the button's top-right due to anchorOrigin and transformOrigin
      // We don't need to manually adjust if the alignment is correct
      // Just ensure the width is correct (already set in PaperProps)
    } catch {}
  }, []);

  // Focus management: Move focus to popover when opened
  useEffect(() => {
    if (isPreviewDialogOpen && previewContentRef.current) {
      // Store the element that had focus before opening
      previousFocusRef.current = document.activeElement;
      
      // Move focus to preview content
      setTimeout(() => {
        if (previewContentRef.current) {
          previewContentRef.current.focus();
        }
      }, 100);
    }
  }, [isPreviewDialogOpen]);

  // Focus management: Return focus when popover closes
  const handlePopoverClose = React.useCallback(() => {
    setIsPreviewDialogOpen(false);
    setAnchorEl(null);
    
    // Return focus to the button that opened the popover
    setTimeout(() => {
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
        previousFocusRef.current.focus();
      } else if (filterPreviewButtonRef.current) {
        filterPreviewButtonRef.current.focus();
      }
      previousFocusRef.current = null;
    }, 100);
  }, []);
  return (
    <Stack 
      component="footer"
      role="contentinfo"
      aria-label="Query builder footer"
      direction="row" 
      spacing={2} 
      alignItems="center" 
      justifyContent="space-between"
    >
      <TextField
        ref={textFieldRef}
        label="Filter name"
        value={handlers.filterName}
        onChange={(e) => handlers.setFilterName(e.target.value)}
        placeholder="e.g., High Priority Interactions"
        sx={{ flex: 1 }}
        size="small"
        color="primary"
        aria-label="Filter name input"
        inputProps={{
          'aria-describedby': 'filter-name-description',
          maxLength: MAX_FILTER_NAME_LENGTH
        }}
      />
      
      <Stack direction="row" spacing={2} role="group" aria-label="Action buttons">
        <Button
          variant="outlined"
          startIcon={<Save />}
          onClick={handlers.handleSave}
          aria-label="Save query filter"
          sx={{
            borderColor: 'rgb(37 99 235)',
            color: 'rgb(37 99 235)',
            fontSize: '0.625rem', // 10px
            fontWeight: 500,
            fontWeight: 600,
            px: 2,
            py: 0.5,
            minWidth: 120,
            borderWidth: 2,
            '&:hover': {
              bgcolor: 'rgb(239 246 255)',
              borderColor: 'rgb(37 99 235)',
              borderWidth: 2,
            },
            '&.Mui-disabled': {
              bgcolor: 'rgb(229 231 235)',
              color: 'rgb(156 163 175)',
              borderColor: 'rgb(229 231 235)',
            }
          }}
        >
          Save
        </Button>

        <Button
          ref={filterPreviewButtonRef}
          variant="outlined"
          onClick={() => {
            // Store current focus before opening
            previousFocusRef.current = document.activeElement;
            setAnchorEl(filterPreviewButtonRef.current);
            setIsPreviewDialogOpen(true);
          }}
          startIcon={<Visibility />}
          aria-label="Open filter preview"
          aria-haspopup="dialog"
          sx={{
            borderColor: 'rgb(37 99 235)',
            color: 'rgb(37 99 235)',
            fontSize: '0.625rem', // 10px
            fontWeight: 600,
            px: 2,
            py: 0.5,
            minWidth: 120,
            borderWidth: 2,
            textTransform: 'none',
            '&:hover': {
              bgcolor: 'rgb(239 246 255)',
              borderColor: 'rgb(37 99 235)',
              borderWidth: 2,
            },
            '&.Mui-disabled': {
              bgcolor: 'rgb(229 231 235)',
              color: 'rgb(156 163 175)',
              borderColor: 'rgb(229 231 235)',
            }
          }}
          disabled={!handlers.editableQuery}
        >
          Filter Preview
        </Button>
        
        <Button
          variant="contained"
          startIcon={<PlayArrow />}
          onClick={handlers.handleRun}
          aria-label="Run query filter"
          sx={{
            bgcolor: 'rgb(37 99 235)',
            color: 'white',
            fontSize: '0.625rem', // 10px
            fontWeight: 500,
            fontWeight: 600,
            px: 2,
            py: 0.5,
            minWidth: 120,
            boxShadow: 2,
            '&:hover': {
              bgcolor: 'rgb(30 64 175)',
              boxShadow: 3,
            },
            '&:active': {
              bgcolor: 'rgb(29 78 216)',
            },
            '&.Mui-disabled': {
              bgcolor: 'rgb(229 231 235)',
              color: 'rgb(156 163 175)',
            }
          }}
        >
          Run
        </Button>
      </Stack>

      <Popover
        open={isPreviewDialogOpen}
        onClose={handlePopoverClose}
        anchorEl={anchorEl}
        anchorOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        onEntering={handlePopoverEntering}
        slotProps={{
          paper: {
            sx: {
              width: '1115px',
              maxWidth: '90vw',
              maxHeight: '40vh',
              mt: 1,
              boxShadow: 4,
              overflow: 'hidden',
            }
          }
        }}
      >
        <Box sx={{ p: 2, overflow: 'hidden', display: 'flex', flexDirection: 'column', height: '100%' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2, flexShrink: 0 }}>
            <Box sx={{ fontSize: '0.75rem', fontWeight: 600 }}>
              Filter Preview
            </Box>
            <Button
              size="small"
              onClick={handlePopoverClose}
              aria-label="Close filter preview"
              sx={{ minWidth: 'auto', p: 0.5 }}
            >
              <Close />
            </Button>
          </Box>
          <Box
            ref={previewContentRef}
            role="region"
            aria-label="Full filter query preview"
            aria-live="polite"
            sx={{
              width: '100%',
              bgcolor: 'rgb(249 250 251)',
              border: '1px solid',
              borderColor: 'rgb(229 231 235)',
              borderRadius: 1,
              p: 2,
              fontFamily: 'monospace',
              fontSize: '0.625rem',
              lineHeight: 1.6,
              overflowX: 'hidden',
              overflowY: 'auto',
              flex: 1,
              minHeight: 0,
              maxHeight: 'calc(40vh - 100px)',
              outline: 'none',
              '&:focus': {
                outline: '2px solid rgb(37 99 235)',
                outlineOffset: '2px',
              },
            }}
            dangerouslySetInnerHTML={{ __html: handlers.renderColoredQuery(handlers.editableQuery) }}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                handlePopoverClose();
              }
              // Trap focus within popover when Tab is pressed
              if (e.key === 'Tab') {
                const focusableElements = e.currentTarget.querySelectorAll(
                  'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
                );
                const firstElement = focusableElements[0];
                const lastElement = focusableElements[focusableElements.length - 1];
                
                if (e.shiftKey && document.activeElement === firstElement) {
                  e.preventDefault();
                  lastElement?.focus();
                } else if (!e.shiftKey && document.activeElement === lastElement) {
                  e.preventDefault();
                  firstElement?.focus();
                }
              }
            }}
          />
        </Box>
      </Popover>
    </Stack>
  );
};

export default FooterSection;

