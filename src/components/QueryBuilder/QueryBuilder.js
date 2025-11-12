import React, { useCallback } from 'react';
import { Box, Paper } from '@mui/material';
import { useQueryBuilder } from './useQueryBuilder';
import ActionBar from './ActionBar/ActionBar';
import ConditionsTable from './ConditionsTable/ConditionsTable';
import FooterSection from './Footer/FooterSection';
import ConditionRow from './ConditionRow/ConditionRow';
import ErrorBoundary from './ErrorBoundary';

function QueryBuilderContent() {
  const handlers = useQueryBuilder({});
  

  const getConditionHelpers = (condition) => {
    const valueInputKey = `${condition.object}.${condition.column}`;
    const isDropdownField = handlers.mockSchemaTypes[valueInputKey] === 'dropdown';
    const fieldType = handlers.mockSchemaTypes[valueInputKey] || 'default';
    const availableOperators = handlers.operatorMap[fieldType] || handlers.operatorMap['default'];
    
    return { isDropdownField, fieldType, availableOperators };
  };

  handlers.showIsNullUI = useCallback((condition, fieldType) => {
    return ['date', 'text', 'number', 'dropdown'].includes(fieldType) && condition.operator === 'is null';
  }, []);

  handlers.showDateRangeUI = useCallback((condition, fieldType) => {
    return fieldType === 'date' && (condition.operator === 'in' || condition.operator === 'not in');
  }, []);

  handlers.showDateTimeUI = useCallback((condition, fieldType) => {
    return fieldType === 'date' && ['on', 'on or before', 'on or after'].includes(condition.operator);
  }, []);

  handlers.showDateTimeRangeUI = useCallback((condition, fieldType) => {
    return fieldType === 'date' && ['between', 'not between'].includes(condition.operator);
  }, []);

  handlers.renderParentheses = useCallback((index) => {
    const completedConditions = handlers.conditions.filter(handlers.isRowComplete);
    if (index >= completedConditions.length) return null;

    const openParens = handlers.groups.filter(g => g.start === index);
    const closeParens = handlers.groups.filter(g => g.end === index);

    openParens.sort((a, b) => b.end - a.end);
    closeParens.sort((a, b) => b.start - a.start);

    const openSpans = openParens.map((g) => {
      const color = handlers.groupColors[g.id] || '#000';
      return <Box key={`open-${g.id}`} component="span" sx={{ color, fontWeight: 'bold' }}>(</Box>;
    });
    const closeSpans = closeParens.map((g) => {
      const color = handlers.groupColors[g.id] || '#000';
      return <Box key={`close-${g.id}`} component="span" sx={{ color, fontWeight: 'bold' }}>)</Box>;
    });
    
    return <>{openSpans}{closeSpans}</>;
  }, [handlers.conditions, handlers.groups, handlers.groupColors, handlers.isRowComplete]);

  handlers.isLastCompleteRow = useCallback((condition, conditions) => {
    const completed = conditions.filter(handlers.isRowComplete);
    return completed.length > 0 && condition === completed[completed.length - 1];
  }, [handlers.isRowComplete]);

  return (
    <Box 
      component="article"
      role="application"
      aria-label="Query Builder"
      sx={{ minHeight: '100vh', bgcolor: 'grey.100', p: 3 }}
    >
      {/* Skip Links for Accessibility */}
      <Box
        component="nav"
        aria-label="Skip links"
        sx={{
          position: 'absolute',
          left: '-9999px',
          '&:focus': {
            position: 'static',
            left: 'auto',
            zIndex: 9999,
            bgcolor: 'rgb(37 99 235)',
            color: 'white',
            p: 1,
            m: 1,
            borderRadius: 1,
          },
        }}
      >
        <a href="#action-bar" style={{ color: 'inherit', textDecoration: 'none', marginRight: '1rem' }}>
          Skip to toolbar
        </a>
        <a href="#conditions-table" style={{ color: 'inherit', textDecoration: 'none', marginRight: '1rem' }}>
          Skip to conditions table
        </a>
        <a href="#footer-actions" style={{ color: 'inherit', textDecoration: 'none' }}>
          Skip to footer actions
        </a>
      </Box>

      <Paper elevation={3} sx={{ p: 3, maxWidth: '1300px', mx: 'auto' }}>
        <Box id="action-bar">
          <ActionBar handlers={handlers} />
        </Box>
        <Box id="conditions-table">
          <ConditionsTable handlers={handlers} ConditionRow={ConditionRow} />
        </Box>
        <Box id="footer-actions">
          <FooterSection handlers={handlers} />
        </Box>
      </Paper>
    </Box>
  );
}

export default function QueryBuilder() {
  return (
    <ErrorBoundary>
      <QueryBuilderContent />
    </ErrorBoundary>
  );
}
