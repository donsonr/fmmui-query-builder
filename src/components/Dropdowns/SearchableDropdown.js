import React from 'react';
import { Autocomplete, TextField, Tooltip, Box } from '@mui/material';

const SearchableDropdown = ({ options, value, onChange, placeholder, disabled, ...props }) => {
  return (
    <Tooltip title={value || ''} placement="right" arrow>
      <Box sx={{ width: '100%' }}>
        <Autocomplete
          freeSolo
          value={value || null}
          onChange={(event, newValue) => onChange(newValue || '')}
          options={options || []}
          disabled={disabled}
          size="small"
          fullWidth
          openOnFocus
          aria-label={props['aria-label'] || placeholder}
          aria-expanded={props['aria-expanded']}
          aria-autocomplete="list"
          aria-haspopup="listbox"
          slotProps={{
            popper: {
              style: {
                minWidth: '300px'
              },
              placement: 'bottom-start'
            },
            listbox: {
              sx: {
                maxHeight: '150px',
                overflowY: 'scroll',
                overflowX: 'hidden',
                minWidth: '300px',
                width: 'auto'
              }
            }
          }}
          sx={{
            '& .MuiOutlinedInput-input': {
              color: 'text.primary',
            },
          }}
          renderInput={(params) => (
            <TextField
              {...params}
              placeholder={placeholder}
              size="small"
              fullWidth
            />
          )}
          renderOption={(props, option) => (
            <li {...props} style={{ whiteSpace: 'nowrap' }}>
              {option}
            </li>
          )}
        />
      </Box>
    </Tooltip>
  );
};

export default SearchableDropdown;
