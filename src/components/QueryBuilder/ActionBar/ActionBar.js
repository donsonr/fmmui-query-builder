import React, { useEffect } from 'react';
import {
  Paper,
  Stack,
  IconButton,
  Tooltip,
  Typography,
} from '@mui/material';
import {
  Add,
  ContentCopy,
  Delete,
  PlaylistAdd,
  PlaylistRemove,
  Cancel,
} from '@mui/icons-material';
import StorageRoundedIcon from '@mui/icons-material/StorageRounded';
import ErrorNotification from '../shared/ErrorNotification';
import CopyNotification from '../shared/CopyNotification';

const ActionBar = ({ handlers }) => {
  // Global keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Only handle shortcuts when not typing in inputs
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.isContentEditable) {
        return;
      }

      const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
      const ctrlKey = isMac ? e.metaKey : e.ctrlKey;

      // Ctrl/Cmd + A: Add condition
      if (ctrlKey && e.key === 'a') {
        e.preventDefault();
        handlers.handleAddCondition();
      }
      // Ctrl/Cmd + C: Copy selected
      else if (ctrlKey && e.key === 'c' && handlers.canCopy) {
        e.preventDefault();
        handlers.handleCopySelected();
      }
      // Ctrl/Cmd + V: Paste (handled by PasteRow component)
      // Ctrl/Cmd + G: Group selected
      else if (ctrlKey && e.key === 'g' && handlers.canGroup) {
        e.preventDefault();
        handlers.handleGroupSelected();
      }
      // Delete/Backspace: Delete selected
      else if ((e.key === 'Delete' || e.key === 'Backspace') && handlers.canRemoveSelected) {
        e.preventDefault();
        handlers.handleRemoveSelectedConditions();
      }
      // Escape: Cancel copy operation
      else if (e.key === 'Escape' && handlers.clipboard) {
        e.preventDefault();
        handlers.handleCancelCopy();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handlers]);

  return (
    <Paper 
      component="section"
      role="toolbar"
      aria-label="Define conditions toolbar"
      variant="outlined" 
      sx={{ p: 2, mb: 2 }}
    >
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        {/* Left Section */}
        <Stack direction="row" spacing={1} alignItems="center" role="group" aria-label="Archive data controls">
          <Typography variant="subtitle2" fontWeight="bold" component="h2" sx={{ fontSize: '14px' }}>
            Define conditions:
          </Typography>
          <Tooltip title="Include Archive Data">
            <IconButton
              onClick={() => handlers.setIncludeArchiveData(!handlers.includeArchiveData)}
              size="small"
              aria-label={handlers.includeArchiveData ? "Archive data is included" : "Include archive data"}
              aria-pressed={handlers.includeArchiveData}
              sx={{ 
                bgcolor: handlers.includeArchiveData ? 'rgb(37 99 235)' : 'rgb(219 234 254)', 
                color: handlers.includeArchiveData ? 'white' : 'rgb(37 99 235)',
                cursor: 'pointer !important',
                '&:hover': { 
                  bgcolor: handlers.includeArchiveData ? 'rgb(30 64 175)' : 'rgb(191 219 254)',
                  color: handlers.includeArchiveData ? 'white' : 'rgb(37 99 235)'
                },
                '&:active': {
                  bgcolor: handlers.includeArchiveData ? 'rgb(29 78 216)' : 'rgb(147 197 253)',
                  color: handlers.includeArchiveData ? 'white' : 'rgb(30 64 175)'
                }
              }}
            >
              <StorageRoundedIcon />
            </IconButton>
          </Tooltip>
          <ErrorNotification error={handlers.error} />
          <CopyNotification notification={handlers.copyNotification} />
        </Stack>
        
        {/* Right Section */}
        <Stack direction="row" spacing={1} role="group" aria-label="Row actions">
          <Tooltip title="Add Condition">
            <IconButton 
              onClick={handlers.handleAddCondition} 
              size="small"
              aria-label="Add condition"
              sx={{ 
                bgcolor: 'rgb(219 234 254)', 
                color: 'rgb(37 99 235)', 
                cursor: 'pointer !important',
                '&:hover': { bgcolor: 'rgb(191 219 254)', color: 'rgb(37 99 235)', cursor: 'pointer !important' },
                '&:active': { bgcolor: 'rgb(147 197 253)', color: 'rgb(30 64 175)' }
              }}
            >
              <Add />
            </IconButton>
          </Tooltip>
          
          <Tooltip title={!handlers.canCopy ? "Copy: Select rows to enable" : "Copy Selected"}>
            <span style={{ display: 'inline-flex' }}>
              <IconButton 
                onClick={handlers.handleCopySelected} 
                size="small" 
                disabled={!handlers.canCopy}
                aria-label="Copy selected rows"
                aria-disabled={!handlers.canCopy}
                sx={{ 
                  bgcolor: 'rgb(219 234 254)', 
                  color: 'rgb(37 99 235)', 
                  cursor: 'pointer !important',
                  '&:hover': { bgcolor: 'rgb(191 219 254)', color: 'rgb(37 99 235)', cursor: 'pointer !important' },
                  '&:active': { bgcolor: 'rgb(147 197 253)', color: 'rgb(30 64 175)' },
                  '&.Mui-disabled': {
                    bgcolor: 'rgb(229 231 235) !important',
                    color: 'grey.600 !important',
                    cursor: 'not-allowed !important'
                  },
                  '&.Mui-disabled:hover': {
                    cursor: 'not-allowed !important'
                  }
                }}
              >
                <ContentCopy />
              </IconButton>
            </span>
          </Tooltip>
          
          {handlers.clipboard && (
            <Tooltip title={`${handlers.clipboard.length} row(s) copied. Click to cancel.`}>
              <span style={{ display: 'inline-flex' }}>
                <IconButton 
                  onClick={handlers.handleCancelCopy} 
                  size="small"
                  aria-label="Cancel copy operation"
                  sx={{ 
                    bgcolor: 'rgb(254 202 202)', 
                    color: 'rgb(220 38 38)', 
                    cursor: 'pointer !important',
                    '&:hover': { bgcolor: 'rgb(252 165 165)', color: 'rgb(220 38 38)', cursor: 'pointer !important' },
                    '&:active': { bgcolor: 'rgb(248 113 113)', color: 'rgb(153 27 27)' },
                  }}
                >
                  <Cancel />
                </IconButton>
              </span>
            </Tooltip>
          )}
          
          <Tooltip title={!handlers.canGroup ? "Group: Select at least 2 rows to enable" : "Group Selected Conditions"}>
            <span style={{ display: 'inline-flex' }}>
              <IconButton 
                onClick={handlers.handleGroupSelected} 
                size="small" 
                disabled={!handlers.canGroup}
                aria-label="Group selected conditions"
                aria-disabled={!handlers.canGroup}
                sx={{ 
                  bgcolor: 'rgb(219 234 254)', 
                  color: 'rgb(37 99 235)', 
                  cursor: 'pointer !important',
                  '&:hover': { bgcolor: 'rgb(191 219 254)', color: 'rgb(37 99 235)', cursor: 'pointer !important' },
                  '&:active': { bgcolor: 'rgb(147 197 253)', color: 'rgb(30 64 175)' },
                  '&.Mui-disabled': {
                    bgcolor: 'rgb(229 231 235) !important',
                    color: 'grey.600 !important',
                    cursor: 'not-allowed !important'
                  },
                  '&.Mui-disabled:hover': {
                    cursor: 'not-allowed !important'
                  }
                }}
              >
                <PlaylistAdd />
              </IconButton>
            </span>
          </Tooltip>
          
          <Tooltip title={!handlers.canRemoveGroup ? "Ungroup: Select grouped rows to enable" : "Ungroup Selected Conditions"}>
            <span style={{ display: 'inline-flex' }}>
              <IconButton 
                onClick={handlers.handleRemoveGroup} 
                size="small" 
                disabled={!handlers.canRemoveGroup}
                aria-label="Ungroup selected conditions"
                aria-disabled={!handlers.canRemoveGroup}
                sx={{ 
                  bgcolor: 'rgb(219 234 254)', 
                  color: 'rgb(37 99 235)', 
                  cursor: 'pointer !important',
                  '&:hover': { bgcolor: 'rgb(191 219 254)', color: 'rgb(37 99 235)', cursor: 'pointer !important' },
                  '&:active': { bgcolor: 'rgb(147 197 253)', color: 'rgb(30 64 175)' },
                  '&.Mui-disabled': {
                    bgcolor: 'rgb(229 231 235) !important',
                    color: 'grey.600 !important',
                    cursor: 'not-allowed !important'
                  },
                  '&.Mui-disabled:hover': {
                    cursor: 'not-allowed !important'
                  }
                }}
              >
                <PlaylistRemove />
              </IconButton>
            </span>
          </Tooltip>
          
          <Tooltip title={!handlers.canRemoveSelected ? "Delete: Select rows to enable" : "Delete Selected"}>
            <span style={{ display: 'inline-flex' }}>
              <IconButton 
                onClick={handlers.handleRemoveSelectedConditions} 
                size="small" 
                disabled={!handlers.canRemoveSelected}
                aria-label="Delete selected rows"
                aria-disabled={!handlers.canRemoveSelected}
                sx={{ 
                  bgcolor: 'rgb(254 202 202)', 
                  color: 'rgb(220 38 38)', 
                  cursor: 'pointer !important',
                  '&:hover': { bgcolor: 'rgb(252 165 165)', color: 'rgb(220 38 38)', cursor: 'pointer !important' },
                  '&:active': { bgcolor: 'rgb(248 113 113)', color: 'rgb(153 27 27)' },
                  '&.Mui-disabled': {
                    bgcolor: 'rgb(229 231 235) !important',
                    color: 'grey.600 !important',
                    cursor: 'not-allowed !important'
                  },
                  '&.Mui-disabled:hover': {
                    cursor: 'not-allowed !important'
                  }
                }}
              >
                <Delete />
              </IconButton>
            </span>
          </Tooltip>
        </Stack>
      </Stack>
    </Paper>
  );
};

export default ActionBar;

