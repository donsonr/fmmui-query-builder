import React, { useCallback, useEffect, useRef } from 'react';
import { TableCell, TextField } from '@mui/material';
import MultiSelectDropdown from '../../Dropdowns/MultiSelectDropdown';
import IsNullValueInput from '../../Inputs/IsNullValueInput';
import DateRangeInput from '../../Inputs/DateRangeInput';
import DateTimePicker from '../../Inputs/DateTimePicker';
import DateTimeRangeInput from '../../Inputs/DateTimeRangeInput';
import { MAX_STRING_VALUE_LENGTH } from '../../../lib/constants/config';

const ValueCell = ({ condition, isEnabled, handlers, fieldType, isDropdownField }) => {
  // Store timeout IDs for cleanup (memory leak prevention)
  const timeoutRefs = useRef([]);
  
  // Clean up timeouts on unmount
  useEffect(() => {
    return () => {
      timeoutRefs.current.forEach(timeoutId => clearTimeout(timeoutId));
      timeoutRefs.current = [];
    };
  }, []);

  // Helper to safely set timeout with cleanup tracking
  const safeSetTimeout = useCallback((callback, delay) => {
    const timeoutId = setTimeout(() => {
      timeoutRefs.current = timeoutRefs.current.filter(id => id !== timeoutId);
      callback();
    }, delay);
    timeoutRefs.current.push(timeoutId);
    return timeoutId;
  }, []);
  const handleValueChange = useCallback((newValue) => {
    handlers.handleConditionChange(condition.id, 'value', newValue);
  }, [handlers, condition.id]);

  const handleTextChange = useCallback((e) => {
    handlers.handleConditionChange(condition.id, 'value', e.target.value);
  }, [handlers, condition.id]);

  const renderValueInput = () => {
    if (handlers.showIsNullUI(condition, fieldType)) {
      return (
        <IsNullValueInput
          value={condition.value}
          onChange={handleValueChange}
          disabled={!isEnabled || !condition.column}
        />
      );
    }
    
    if (isDropdownField) {
      return (
        <MultiSelectDropdown
          options={handlers.fieldSpecificOptions[`${condition.object}.${condition.column}`] || []}
          value={condition.value}
          onChange={handleValueChange}
          onError={(errorMessage) => {
            handlers.setError(errorMessage);
            safeSetTimeout(() => handlers.setError(''), 10000);
          }}
          placeholder="Value"
          disabled={!isEnabled || !condition.column}
        />
      );
    }
    
    if (handlers.showDateRangeUI(condition, fieldType)) {
      return (
        <DateRangeInput
          value={condition.value}
          onChange={handleValueChange}
          disabled={!isEnabled || !condition.column}
        />
      );
    }
    
    if (handlers.showDateTimeUI(condition, fieldType)) {
      return (
        <DateTimePicker
          value={condition.value}
          onChange={handleValueChange}
          disabled={!isEnabled || !condition.column}
        />
      );
    }
    
    if (handlers.showDateTimeRangeUI(condition, fieldType)) {
      return (
        <DateTimeRangeInput
          value={condition.value}
          onChange={handleValueChange}
          disabled={!isEnabled || !condition.column}
        />
      );
    }
    
    // Default TextField
    return (
      <TextField
        placeholder="Value"
        type={fieldType === 'number' ? 'number' : 'text'}
        inputProps={fieldType === 'number' ? {
          min: -2147483647,
          max: 2147483647,
        } : {
          maxLength: MAX_STRING_VALUE_LENGTH,
        }}
        value={String(condition.value ?? '')}
        onChange={handleTextChange}
        onBlur={(e) => {
          if (fieldType === 'number' && condition.value) {
            const numValue = parseFloat(condition.value);
            if (isNaN(numValue) || numValue < -2147483647 || numValue > 2147483647) {
              // Reset to valid range
              let clampedValue = numValue;
              if (!isNaN(numValue)) {
                if (numValue < -2147483647) {
                  clampedValue = -2147483647;
                } else if (numValue > 2147483647) {
                  clampedValue = 2147483647;
                }
              } else {
                clampedValue = '';
              }
              handlers.handleConditionChange(condition.id, 'value', String(clampedValue));
              // Set error after reset
              safeSetTimeout(() => {
                handlers.setError('Number value must be between -2,147,483,647 and 2,147,483,647');
                // Clear error after 10 seconds
                safeSetTimeout(() => {
                  handlers.setError('');
                }, 10000);
              }, 0);
            } else {
              // Clear error if value is valid
              handlers.setError('');
            }
          }
        }}
        disabled={!isEnabled || !condition.column}
        size="small"
        fullWidth
        color="primary"
      />
    );
  };

  return (
    <TableCell sx={{ bgcolor: 'inherit' }}>
      {renderValueInput()}
    </TableCell>
  );
};

export default React.memo(ValueCell);

