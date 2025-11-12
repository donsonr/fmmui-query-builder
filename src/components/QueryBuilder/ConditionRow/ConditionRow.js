import React, { useRef, useEffect } from 'react';
import { TableRow } from '@mui/material';
import SelectCell from './SelectCell';
import GroupCell from './GroupCell';
import ObjectCell from './ObjectCell';
import FieldCell from './FieldCell';
import OperatorCell from './OperatorCell';
import ValueCell from './ValueCell';
import GroupingCell from './GroupingCell';

const ConditionRow = ({ condition, index, isEnabled, handlers, availableOperators, fieldType, isDropdownField }) => {
  const rowRef = useRef(null);
  const completedConditions = handlers.conditions.filter(handlers.isRowComplete);
  const completedIndex = completedConditions.findIndex(c => c.id === condition.id);
  const isFocused = completedIndex === handlers.focusedRowIndex && handlers.isRowComplete(condition);

  // Register row ref
  useEffect(() => {
    if (rowRef.current && condition.id) {
      handlers.rowRefs.current.set(condition.id, rowRef.current);
    }
    return () => {
      if (condition.id) {
        handlers.rowRefs.current.delete(condition.id);
      }
    };
  }, [condition.id, handlers.rowRefs]);

  return (
    <TableRow
      ref={rowRef}
      aria-label={`Row ${index + 1}`}
      aria-selected={condition.isSelected}
      role="row"
      tabIndex={handlers.isRowComplete(condition) ? 0 : -1}
      sx={{
        bgcolor: condition.isSelected ? 'rgb(239 246 255)' : isFocused ? 'rgb(219 234 254)' : 'white',
        '&:hover': { bgcolor: 'rgb(249 250 251)' },
        '&:focus': {
          outline: '2px solid rgb(37 99 235)',
          outlineOffset: '-2px',
        },
        '&:focus-visible': {
          outline: '2px solid rgb(37 99 235)',
          outlineOffset: '-2px',
        },
      }}
      onFocus={() => {
        if (handlers.isRowComplete(condition) && completedIndex >= 0) {
          handlers.setFocusedRowIndex(completedIndex);
        }
      }}
    >
      <SelectCell condition={condition} handlers={handlers} />
      <GroupCell condition={condition} index={index} handlers={handlers} />
      <ObjectCell condition={condition} isEnabled={isEnabled} handlers={handlers} />
      <FieldCell condition={condition} isEnabled={isEnabled} handlers={handlers} />
      <OperatorCell condition={condition} isEnabled={isEnabled} handlers={handlers} availableOperators={availableOperators} />
      <ValueCell condition={condition} isEnabled={isEnabled} handlers={handlers} fieldType={fieldType} isDropdownField={isDropdownField} />
      <GroupingCell condition={condition} handlers={handlers} />
    </TableRow>
  );
};

export default React.memo(ConditionRow);
