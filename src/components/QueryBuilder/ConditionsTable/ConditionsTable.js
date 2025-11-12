import React, { useMemo, useEffect, useRef } from 'react';
import { Paper, Table, TableBody } from '@mui/material';
import TableHeader from './TableHeader';
import PasteRow from '../PasteRow';

const ConditionsTable = ({ handlers, ConditionRow }) => {
  const operatorMapDefault = useMemo(() => handlers.operatorMap['default'] || ['=', 'contains', 'is null'], [handlers.operatorMap]);
  const tableRef = useRef(null);
  const completedConditions = useMemo(() => 
    handlers.conditions.filter(handlers.isRowComplete), 
    [handlers.conditions, handlers.isRowComplete]
  );

  // Keyboard navigation handler for table rows
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Only handle if focus is within the table
      if (!tableRef.current?.contains(document.activeElement)) return;

      const numRows = completedConditions.length;
      if (numRows === 0) return;

      let nextIndex = handlers.focusedRowIndex;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        nextIndex = handlers.focusedRowIndex >= numRows - 1 ? 0 : handlers.focusedRowIndex + 1;
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        nextIndex = handlers.focusedRowIndex <= 0 ? numRows - 1 : handlers.focusedRowIndex - 1;
      } else if (e.key === ' ' && handlers.focusedRowIndex > -1) {
        const focusedCondition = completedConditions[handlers.focusedRowIndex];
        if (focusedCondition) {
          e.preventDefault();
          handlers.handleConditionChange(focusedCondition.id, 'isSelected', !focusedCondition.isSelected);
        }
        return;
      } else if (e.key === 'Enter' && handlers.focusedRowIndex > -1) {
        const focusedCondition = completedConditions[handlers.focusedRowIndex];
        if (focusedCondition) {
          e.preventDefault();
          const rowEl = handlers.rowRefs.current.get(focusedCondition.id);
          if (rowEl) {
            const firstInput = rowEl.querySelector('input, select, button');
            if (firstInput) {
              firstInput.focus();
            }
          }
        }
        return;
      } else {
        return; // Not a keyboard navigation key
      }

      if (nextIndex !== handlers.focusedRowIndex) {
        handlers.setFocusedRowIndex(nextIndex);
      }
    };

    const tableElement = tableRef.current;
    if (tableElement) {
      tableElement.addEventListener('keydown', handleKeyDown);
      return () => {
        tableElement.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [handlers, completedConditions]);

  // Scroll to first paste row when copy happens
  useEffect(() => {
    if (handlers.canPaste && handlers.hoveredPasteIndex === 0 && tableRef.current) {
      const firstPasteRow = tableRef.current.querySelector('[data-paste-row-index="0"]');
      if (firstPasteRow) {
        // Use setTimeout to ensure DOM is updated
        const timeoutId = setTimeout(() => {
          // Scroll within the Paper container
          const container = tableRef.current;
          if (container) {
            const rowTop = firstPasteRow.offsetTop;
            const containerTop = container.scrollTop;
            const containerHeight = container.clientHeight;
            const rowHeight = firstPasteRow.offsetHeight;
            
            // Check if row is not visible in viewport
            if (rowTop < containerTop || rowTop + rowHeight > containerTop + containerHeight) {
              container.scrollTo({
                top: rowTop - 20, // Add small offset
                behavior: 'smooth'
              });
            }
          }
        }, 100);
        return () => clearTimeout(timeoutId);
      }
    }
  }, [handlers.canPaste, handlers.hoveredPasteIndex]);

  return (
    <Paper 
      ref={tableRef}
      component="section"
      role="region"
      aria-label="Query conditions table"
      variant="outlined" 
      sx={{ mb: 2, maxHeight: 240, overflow: 'auto', overflowX: 'hidden', bgcolor: 'rgb(239 246 255)' }}
      tabIndex={0}
    >
      <Table stickyHeader size="small" role="table" aria-label="Query conditions" sx={{ '& td': { padding: '4px 8px' } }}>
        <TableHeader />
        <TableBody>
          <PasteRow
            index={0}
            onPaste={handlers.handlePaste}
            isVisible={handlers.canPaste && handlers.hoveredPasteIndex === 0}
            onHover={handlers.setHoveredPasteIndex}
            canPaste={handlers.canPaste}
          />
          {handlers.conditions.map((condition, index) => {
            const valueInputKey = `${condition.object}.${condition.column}`;
            const fieldType = handlers.mockSchemaTypes[valueInputKey] || 'default';
            const isDropdownField = handlers.mockSchemaTypes[valueInputKey] === 'dropdown';
            const availableOperatorsRaw = handlers.operatorMap[fieldType];
            const availableOperators = (availableOperatorsRaw && Array.isArray(availableOperatorsRaw) && availableOperatorsRaw.length > 0)
              ? availableOperatorsRaw
              : operatorMapDefault;

            return (
              <React.Fragment key={condition.id}>
                <ConditionRow
                  key={condition.id}
                  condition={condition}
                  index={index}
                  isEnabled={index === 0 || handlers.isRowComplete(handlers.conditions[index - 1]) || handlers.isRowComplete(condition)}
                  handlers={handlers}
                  availableOperators={availableOperators}
                  fieldType={fieldType}
                  isDropdownField={isDropdownField}
                />
                <PasteRow
                  index={index + 1}
                  onPaste={handlers.handlePaste}
                  isVisible={handlers.canPaste && handlers.hoveredPasteIndex === index + 1}
                  onHover={handlers.setHoveredPasteIndex}
                  canPaste={handlers.canPaste}
                />
              </React.Fragment>
            );
          })}
        </TableBody>
      </Table>
    </Paper>
  );
};

export default React.memo(ConditionsTable);

