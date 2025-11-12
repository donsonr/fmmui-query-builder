import React, { useCallback } from 'react';
import { TableCell, Box, Tooltip } from '@mui/material';
import HierarchicalDropdown from '../../Dropdowns/HierarchicalDropdown';

const FieldCell = ({ condition, isEnabled, handlers }) => {
  const getTooltipTitle = () => {
    if (!condition.column || !condition.object) return '';
    
    const flatSchema = handlers.mockHierarchicalSchema[condition.object] || {};
    const flattenSchemaForSearch = (node, path = []) => {
      if (!node) return [];
      return Object.entries(node).reduce((acc, [key, value]) => {
        const newPath = [...path, key];
        if (value.fields) {
          value.fields.forEach(field => {
            acc.push({ field, path: [...newPath, field].join(' > ') });
          });
        } else {
          acc.push(...flattenSchemaForSearch(value, newPath));
        }
        return acc;
      }, []);
    };
    const flattened = flattenSchemaForSearch(flatSchema);
    const fieldEntry = flattened.find(opt => opt.field === condition.column);
    return fieldEntry ? fieldEntry.path : condition.column;
  };

  return (
    <TableCell sx={{ bgcolor: 'inherit' }}>
      <Tooltip title={getTooltipTitle()} placement="right" arrow>
        <Box sx={{ width: '100%' }}>
          <HierarchicalDropdown
            options={condition.object ? handlers.mockHierarchicalSchema[condition.object] : {}}
            value={condition.column}
            onChange={useCallback((value) => handlers.handleConditionChange(condition.id, 'column', value), [handlers, condition.id])}
            placeholder="Field"
            disabled={!isEnabled || !condition.object}
          />
        </Box>
      </Tooltip>
    </TableCell>
  );
};

export default React.memo(FieldCell);

