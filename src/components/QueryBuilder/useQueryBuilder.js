import { useState, useRef, useCallback, useMemo, useEffect, useLayoutEffect } from 'react';
import DOMPurify from 'dompurify';
import { useDebounce } from '../../lib/hooks/useDebounce';
import { isRowComplete, sanitizeFilterName } from '../../lib/utils/sqlHelpers';
import { generateSql } from '../../lib/utils/sqlGenerator';
import { operatorMap, operatorSqlMap, mockSchemaTypes, fieldSpecificOptions } from '../../lib/constants/operators';
import { mockHierarchicalSchema, mockSchema } from '../../lib/constants/schema';
import { parenColors, MAX_CONDITIONS, MAX_GROUPINGS, getGroupColor, MAX_STRING_VALUE_LENGTH, MAX_IN_CLAUSE_ITEMS, MAX_PASTE_CONDITIONS, MAX_SQL_QUERY_LENGTH, MAX_FILTER_NAME_LENGTH, MAX_GROUP_NESTING_DEPTH } from '../../lib/constants/config';

export const useQueryBuilder = ({
  initialConditions,
  initialGroups,
  initialFilterName,
  onChange,
}) => {
  const nextId = useRef(0);
  const getUniqueId = useCallback(() => {
    nextId.current += 1;
    return `${Date.now()}-${nextId.current}`;
  }, []);
  
  const defaultInitialConditions = useMemo(() => [
    { id: getUniqueId(), object: 'Tickets', column: 'Status', operator: 'in', value: (fieldSpecificOptions['Tickets.Status'] || []).slice(0, 100), grouping: 'AND', isSelected: false },
    { id: getUniqueId(), object: 'Tickets', column: 'Ticket Id', operator: '=', value: '12345', grouping: 'AND', isSelected: false },
    { id: getUniqueId(), object: 'Users', column: 'Email', operator: 'contains', value: '@example.com', grouping: 'AND', isSelected: false },
    { id: getUniqueId(), object: 'Products', column: 'Price', operator: '>=', value: '100', grouping: 'AND', isSelected: false },
    { id: getUniqueId(), object: 'Orders', column: 'Total Amount', operator: '>', value: '500', grouping: 'OR', isSelected: false },
    { id: getUniqueId(), object: 'Customers', column: 'Phone', operator: 'is null', value: 'No', grouping: 'AND', isSelected: false },
    { id: getUniqueId(), object: 'Employees', column: 'Department', operator: 'contains', value: 'IT', grouping: 'OR', isSelected: false },
    { id: getUniqueId(), object: 'Categories', column: 'Category Name', operator: 'contains', value: 'Electronics', grouping: 'AND', isSelected: false },
    { id: getUniqueId(), object: 'Inventory', column: 'Quantity', operator: '<', value: '10', grouping: 'OR', isSelected: false },
    { id: getUniqueId(), object: 'Payments', column: 'Amount', operator: '>=', value: '1000', grouping: 'AND', isSelected: false },
    { id: getUniqueId(), object: 'Transactions', column: 'Transaction Id', operator: '=', value: '12345', grouping: 'OR', isSelected: false },
    { id: getUniqueId(), object: 'Projects', column: 'Project Name', operator: 'contains', value: 'Phase', grouping: 'AND', isSelected: false },
    { id: getUniqueId(), object: 'Tasks', column: 'Assignee', operator: 'is null', value: 'Yes', grouping: 'OR', isSelected: false },
    { id: getUniqueId(), object: 'Documents', column: 'Document Name', operator: 'contains', value: 'report', grouping: 'AND', isSelected: false },
    { id: getUniqueId(), object: 'Comments', column: 'Author', operator: '=', value: 'John Doe', grouping: 'OR', isSelected: false },
    { id: getUniqueId(), object: 'Attachments', column: 'File Name', operator: 'contains', value: 'report', grouping: 'AND', isSelected: false },
    { id: getUniqueId(), object: 'Companies', column: 'Employee Count', operator: '>=', value: '50', grouping: 'OR', isSelected: false },
    { id: getUniqueId(), object: 'Contracts', column: 'Value', operator: '>', value: '10000', grouping: 'AND', isSelected: false },
    { id: getUniqueId(), object: 'Invoices', column: 'Invoice Number', operator: 'contains', value: 'INV', grouping: 'OR', isSelected: false },
    { id: getUniqueId(), object: 'Reports', column: 'Report Name', operator: '=', value: 'Summary', grouping: 'AND', isSelected: false },
    { id: getUniqueId(), object: 'Analytics', column: 'Metric Name', operator: '=', value: 'Page Views', grouping: 'OR', isSelected: false },
    { id: getUniqueId(), object: 'Locations', column: 'Country', operator: '=', value: 'USA', grouping: 'AND', isSelected: false },
    { id: getUniqueId(), object: 'Assets', column: 'Category', operator: 'contains', value: 'Hardware', grouping: 'OR', isSelected: false },
    { id: getUniqueId(), object: 'Tickets', column: 'Creation Date', operator: 'between', value: { start: { date: '2024-01-01', time: '09:00' }, end: { date: '2024-12-31', time: '18:00' } }, grouping: 'AND', isSelected: false },
    { id: getUniqueId(), object: '', column: '', operator: '=', value: '', grouping: 'AND', isSelected: false },
  ], [getUniqueId]);

  const isControlled = initialConditions !== undefined;

  // Create initial groups: between 1st row and Nth row (limited to 10 groups)
  const defaultInitialGroups = useMemo(() => {
    const completedConditions = defaultInitialConditions.filter(c => c.object || c.column);
    // Limit to 9 groups for Row 1
    const maxInitialGroups = Math.min(9, completedConditions.length - 1);
    return completedConditions.slice(1, maxInitialGroups + 1).map((_, index) => ({
      id: getUniqueId(),
      start: 0,
      end: index + 1
    }));
  }, [getUniqueId]);

  const [internalConditions, setInternalConditions] = useState(() => initialConditions || defaultInitialConditions);
  const [internalGroups, setInternalGroups] = useState(initialGroups || defaultInitialGroups);
  const [internalFilterName, setInternalFilterName] = useState(initialFilterName || '');
  
  const conditions = isControlled ? initialConditions : internalConditions;
  const groups = isControlled ? initialGroups : internalGroups;
  const filterName = isControlled ? initialFilterName : internalFilterName;

  const [clipboard, setClipboard] = useState(null);
  const [copyNotification, setCopyNotification] = useState('');
  const [editableQuery, setEditableQuery] = useState('');
  const [error, setError] = useState('');
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isPreviewFocused, setIsPreviewFocused] = useState(false);
  const isParsing = useRef(false); 
  const [groupColors, setGroupColors] = useState({});
  const [focusedRowIndex, setFocusedRowIndex] = useState(-1);
  const rowRefs = useRef(new Map());
  const scrollContainerRef = useRef(null);
  const [includeArchiveData, setIncludeArchiveData] = useState(false);
  const [hoveredPasteIndex, setHoveredPasteIndex] = useState(null);
  const timeoutRefs = useRef(new Set()); // Store timeout IDs for cleanup

  // Clean up row refs when conditions are removed (fix memory leak)
  useEffect(() => {
    const conditionIds = new Set(conditions.map(c => c?.id).filter(Boolean));
    rowRefs.current.forEach((ref, id) => {
      if (!conditionIds.has(id)) {
        rowRefs.current.delete(id);
      }
    });
  }, [conditions]);

  // Clean up all timeouts on unmount (fix memory leak)
  useEffect(() => {
    return () => {
      timeoutRefs.current.forEach(timeoutId => clearTimeout(timeoutId));
      timeoutRefs.current.clear();
    };
  }, []);

  // Helper function to safely set timeout with cleanup tracking
  const safeSetTimeout = useCallback((callback, delay) => {
    const timeoutId = setTimeout(() => {
      timeoutRefs.current.delete(timeoutId);
      callback();
    }, delay);
    timeoutRefs.current.add(timeoutId);
    return timeoutId;
  }, []);

  const updateState = useCallback((newState) => {
    if (isControlled) {
      onChange?.(newState);
    } else {
      setInternalConditions(newState.conditions);
      setInternalGroups(newState.groups);
      setInternalFilterName(newState.filterName);
    }
  }, [isControlled, onChange]);

  const debouncedConditions = useDebounce(conditions, 250);
  const debouncedGroups = useDebounce(groups, 250);

  const renderColoredQuery = (query) => {
    if (!query) return '';
    
    // Sanitize input query to prevent XSS attacks
    const sanitizedQuery = DOMPurify.sanitize(query, { ALLOWED_TAGS: [] });
    
    let coloredHtml = '';
    const colorStack = [];
    let colorIndex = 0;
    
    const parts = sanitizedQuery.split(/(\(|\))/g).filter(Boolean);
    
    parts.forEach(part => {
      if (part === '(') {
        // Use the same color system as visual rendering
        const color = parenColors[colorIndex % parenColors.length];
        colorStack.push(color);
        colorIndex++;
        // Escape HTML and use DOMPurify for additional safety
        const safeColor = DOMPurify.sanitize(color);
        coloredHtml += `<span style="color: ${safeColor}; font-weight: bold; font-size: 0.875rem; letter-spacing: 0.2em;">(</span>`;
      } else if (part === ')') {
        const color = colorStack.pop() || '#000';
        const safeColor = DOMPurify.sanitize(color);
        coloredHtml += `<span style="color: ${safeColor}; font-weight: bold; font-size: 0.875rem; letter-spacing: 0.2em;">)</span>`;
      } else {
        // Double-escape HTML entities for safety
        const escapedPart = part
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;')
          .replace(/'/g, '&#x27;');
        coloredHtml += `<span>${escapedPart}</span>`;
      }
    });
    
    // Final sanitization pass before returning
    return DOMPurify.sanitize(coloredHtml, { 
      ALLOWED_TAGS: ['span'],
      ALLOWED_ATTR: ['style']
    });
  };

  useEffect(() => {
    if (isParsing.current) return;
    const newSql = generateSql(debouncedConditions, debouncedGroups);
    
    // Performance validation: SQL query length
    if (newSql.length > MAX_SQL_QUERY_LENGTH) {
      setError(`Generated SQL query is too long (${newSql.length} characters). Maximum allowed is ${MAX_SQL_QUERY_LENGTH} characters. Please reduce the number of conditions or groups.`);
      // Still set the query but warn the user
    }
    // Note: Don't clear error here as it might be set by other validations
    
    setEditableQuery(newSql);
  }, [debouncedConditions, debouncedGroups]);

  useEffect(() => {
    const newGroupColors = {};
    const events = [];
    groups.forEach((group, groupIndex) => {
      events.push({ index: group.start, type: 'open', id: group.id, groupIndex });
      events.push({ index: group.end + 0.5, type: 'close', id: group.id });
    });

    events.sort((a, b) => a.index - b.index);

    const openedGroups = [];

    events.forEach(event => {
      if (event.type === 'open') {
        // Use the groupIndex to generate a unique color
        const color = getGroupColor(event.groupIndex);
        openedGroups.push(event.id);
        newGroupColors[event.id] = color;
      } else if (event.type === 'close') {
        openedGroups.pop();
      }
    });

    setGroupColors(newGroupColors);
  }, [groups]);

  useLayoutEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, []);

  const handleConditionChange = useCallback((id, field, value) => {
    // Performance validation: String value length
    if (field === 'value' && typeof value === 'string' && value.length > MAX_STRING_VALUE_LENGTH) {
      setError(`Value too long. Maximum length is ${MAX_STRING_VALUE_LENGTH} characters.`);
      safeSetTimeout(() => setError(''), 5000);
      return;
    }

    // Performance validation: IN clause array size
    if (field === 'value' && Array.isArray(value) && value.length > MAX_IN_CLAUSE_ITEMS) {
      setError(`Too many items in selection. Maximum is ${MAX_IN_CLAUSE_ITEMS} items.`);
      safeSetTimeout(() => setError(''), 5000);
      return;
    }

    let newConditions = conditions.map(c => {
      if (c.id !== id) return c;

      const updatedCondition = { ...c, [field]: value };

      if (field === 'object') {
        updatedCondition.column = '';
        updatedCondition.operator = operatorMap['default'][0];
        updatedCondition.value = '';
      }

      if (field === 'object' || field === 'column' || field === 'operator') {
        const newFieldKey = `${updatedCondition.object}.${updatedCondition.column}`;
        const newFieldType = mockSchemaTypes[newFieldKey] || 'default';
        const newAvailableOperators = operatorMap[newFieldType];
        
        if (field !== 'operator' && !newAvailableOperators.includes(updatedCondition.operator)) {
          updatedCondition.operator = newAvailableOperators[0];
        }
        
        const newOperator = updatedCondition.operator;
        
        if (field === 'column' || field === 'operator') {
          if (newFieldType === 'dropdown' && newOperator !== 'is null') {
            updatedCondition.value = [];
          } else if (newOperator === 'is null') {
            updatedCondition.value = 'Yes';
          } else {
            updatedCondition.value = '';
          }
        }

        const finalFieldKey = `${updatedCondition.object}.${updatedCondition.column}`;
        const finalFieldType = mockSchemaTypes[finalFieldKey] || 'default';
        
        if (finalFieldType === 'date' && (newOperator === 'in' || newOperator === 'not in')) {
          if (typeof updatedCondition.value !== 'object' || !updatedCondition.value.hasOwnProperty('period')) {
            updatedCondition.value = { period: 'Current', n: 1, unit: 'Days' };
          }
        } else if (finalFieldType === 'date' && ['on', 'on or before', 'on or after'].includes(newOperator)) {
          if (typeof updatedCondition.value !== 'object' || !updatedCondition.value.hasOwnProperty('date')) {
            updatedCondition.value = { date: '', time: null };
          }
        } else if (finalFieldType === 'date' && ['between', 'not between'].includes(newOperator)) {
          if (typeof updatedCondition.value !== 'object' || !updatedCondition.value.hasOwnProperty('start')) {
            updatedCondition.value = { start: { date: '', time: null }, end: { date: '', time: null } };
          }
        } else if (newOperator === 'is null') {
          if(field === 'column' || field === 'operator') {
            updatedCondition.value = 'Yes';
          }
        } else if (finalFieldType !== 'dropdown' && typeof updatedCondition.value === 'object' && updatedCondition.value !== null) {
          updatedCondition.value = '';
        } else if (finalFieldType === 'dropdown' && !Array.isArray(updatedCondition.value) && newOperator !== 'is null') {
          updatedCondition.value = [];
        }
      }

      // Performance validation: Trim IN clause arrays if too large
      if (field === 'value' && Array.isArray(updatedCondition.value) && updatedCondition.value.length > MAX_IN_CLAUSE_ITEMS) {
        updatedCondition.value = updatedCondition.value.slice(0, MAX_IN_CLAUSE_ITEMS);
        setError(`Selection limited to ${MAX_IN_CLAUSE_ITEMS} items for performance.`);
        safeSetTimeout(() => setError(''), 5000);
      }
      
      return updatedCondition;
    });
    const lastCondition = newConditions[newConditions.length - 1];
    if (isRowComplete(lastCondition) && newConditions.length < MAX_CONDITIONS + 1) {
      newConditions.push({ id: getUniqueId(), object: '', column: '', operator: '=', value: '', grouping: 'AND', isSelected: false });
    }
    
    setError('');
    updateState({ conditions: newConditions, groups, filterName });
  }, [conditions, groups, filterName, updateState, safeSetTimeout]);

  const handleAddCondition = useCallback(() => {
    if (conditions.length >= MAX_CONDITIONS) {
      setError(`Cannot add more than ${MAX_CONDITIONS} conditions to maintain performance.`);
      return;
    }
    const newConditions = [...conditions, { id: getUniqueId(), object: '', column: '', operator: '=', value: '', grouping: 'AND', isSelected: false }];
    updateState({ conditions: newConditions, groups, filterName });
  }, [conditions, groups, filterName, updateState, getUniqueId]);

  const handleCopySelected = useCallback(() => {
    const selectedConditions = conditions
      .filter(c => c.isSelected && isRowComplete(c))
      .map(c => {
        const { id, isSelected, ...rest } = c;
        return rest;
      });
    if (selectedConditions.length > 0) {
      setClipboard(selectedConditions);
      const message = `Copied ${selectedConditions.length} row${selectedConditions.length > 1 ? 's' : ''}.`;
      setCopyNotification(message);
      safeSetTimeout(() => setCopyNotification(''), 3000);
      // Show first paste row when copy happens (scrolling handled in ConditionsTable)
      setHoveredPasteIndex(0);
    }
  }, [conditions, safeSetTimeout]);

  const handleCancelCopy = useCallback(() => {
    setClipboard(null);
    setCopyNotification('Copy cancelled.');
    safeSetTimeout(() => setCopyNotification(''), 3000);
  }, [safeSetTimeout]);

  const handleRemoveSelectedConditions = useCallback(() => {
    // Validate inputs
    if (!Array.isArray(conditions) || !Array.isArray(groups)) {
      setError('Invalid state for removal.');
      return;
    }
    
    const idsToRemove = new Set(conditions.filter(c => c && c.isSelected).map(c => c.id).filter(Boolean));
    if (idsToRemove.size === 0) return;
    
    const newConditions = conditions.filter(c => c && !idsToRemove.has(c.id));
    const indexMap = {};
    let newIndex = 0;
    
    conditions.filter(isRowComplete).forEach((cond, oldIndex) => {
      if (cond && !idsToRemove.has(cond.id)) {
        indexMap[oldIndex] = newIndex++;
      }
    });
    
    // Validate and update groups with bounds checking
    const updatedGroups = groups
      .filter(g => g && typeof g.start === 'number' && typeof g.end === 'number')
      .map(g => {
        const newStart = indexMap[g.start];
        const newEnd = indexMap[g.end];
        
        // Validate mapped indices exist and are valid
        if (newStart !== undefined && newEnd !== undefined && 
            newStart >= 0 && newEnd >= 0 && 
            newStart < newConditions.length && newEnd < newConditions.length &&
            newStart <= newEnd) {
          return { ...g, start: newStart, end: newEnd };
        }
        return null; // Invalid group, will be filtered out
      })
      .filter(g => g !== null && g.start < g.end);
      
    updateState({ conditions: newConditions, groups: updatedGroups, filterName });
  }, [conditions, groups, filterName, updateState]);

  const handleGroupSelected = useCallback(() => {
    setError('');
    
    // Validate inputs
    if (!Array.isArray(conditions) || !Array.isArray(groups)) {
      setError('Invalid state for grouping.');
      return;
    }
    
    const completedConditions = conditions.filter(isRowComplete);
    const selectedIndices = completedConditions.reduce((acc, cond, index) => {
      if (cond && cond.isSelected) acc.push(index);
      return acc;
    }, []);
    
    if (selectedIndices.length < 2) {
      setError('Please select at least two conditions to group.');
      return;
    }
    
    // Fix: Already validated length >= 2, so Math.min/Math.max are safe
    const start = Math.min(...selectedIndices);
    const end = Math.max(...selectedIndices);
    
    // Validate indices are within bounds
    if (start < 0 || end < 0 || start >= completedConditions.length || end >= completedConditions.length) {
      setError('Invalid condition selection.');
      return;
    }

    const groupAlreadyExists = groups.some(g => g.start === start && g.end === end);
    if (groupAlreadyExists) {
      setError('These rows are already grouped.');
      return;
    }

    const newGroupRange = { start, end };
    const isInvalidOverlap = groups.some(existingGroup => {
      // Validate existing group structure
      if (!existingGroup || typeof existingGroup.start !== 'number' || typeof existingGroup.end !== 'number') {
        return false; // Skip invalid groups
      }
      
      const newIsSubset = newGroupRange.start >= existingGroup.start && newGroupRange.end <= existingGroup.end;
      const existingIsSubset = existingGroup.start >= newGroupRange.start && existingGroup.end <= newGroupRange.end;
      if (newIsSubset || existingIsSubset) return false;
      const hasOverlap = newGroupRange.start <= existingGroup.end && newGroupRange.end >= existingGroup.start;
      return hasOverlap;
    });
    if (isInvalidOverlap) {
      setError('Cannot create overlapping groups. Groups must be fully nested or completely separate.');
      return;
    }
    
    // Performance validation: Calculate group nesting depth
    const calculateNestingDepth = (targetStart, targetEnd, allGroups) => {
      let maxDepth = 0;
      for (const group of allGroups) {
        if (group.start < targetStart && group.end > targetEnd) {
          const depth = calculateNestingDepth(group.start, group.end, allGroups.filter(g => g.id !== group.id)) + 1;
          maxDepth = Math.max(maxDepth, depth);
        }
      }
      return maxDepth;
    };
    
    const currentDepth = calculateNestingDepth(start, end, groups);
    if (currentDepth + 1 > MAX_GROUP_NESTING_DEPTH) {
      setError(`Maximum nesting depth of ${MAX_GROUP_NESTING_DEPTH} levels exceeded.`);
      return;
    }
    
    // Check if any row in the new group would exceed 10 groupings
    const maxGroupingsPerRow = 10;
    for (let i = start; i <= end; i++) {
      // Validate row index
      if (i < 0 || i >= completedConditions.length) continue;
      
      const rowGroups = groups.filter(g => {
        // Validate group structure
        if (!g || typeof g.start !== 'number' || typeof g.end !== 'number') return false;
        return (i >= g.start && i <= g.end) || (g.start === i) || (g.end === i);
      });
      
      if (rowGroups.length + 1 > maxGroupingsPerRow) {
        setError(`Maximum of ${maxGroupingsPerRow} groupings allowed for a single row.`);
        return;
      }
    }
    
    if (groups.length >= MAX_GROUPINGS) {
      setError(`Maximum of ${MAX_GROUPINGS} groupings allowed.`);
      return;
    }
    const newGroups = [...groups, { id: getUniqueId(), start, end }];
    const newConditions = conditions.map(c => ({ ...c, isSelected: false }));
    updateState({ conditions: newConditions, groups: newGroups, filterName });
  }, [conditions, groups, filterName, updateState, getUniqueId]);


  const handleRemoveGroup = useCallback(() => {
    const completedConditions = conditions.filter(isRowComplete);
    const selectedIndices = completedConditions.reduce((acc, cond, index) => {
      if (cond.isSelected) acc.push(index);
      return acc;
    }, []);

    if (selectedIndices.length === 0) {
      setError('Please select conditions within a group to remove it.');
      return;
    }

    const start = Math.min(...selectedIndices);
    const end = Math.max(...selectedIndices);

    const groupToRemove = groups.find(g => g.start === start && g.end === end);
    if (!groupToRemove) {
      setError('The selected conditions do not form a valid group.');
      return;
    }
    const newGroups = groups.filter(g => g.id !== groupToRemove.id);
    const newConditions = conditions.map(c => ({ ...c, isSelected: false }));
    updateState({ conditions: newConditions, groups: newGroups, filterName });
  }, [conditions, groups, filterName, updateState]);

  const handlePaste = useCallback((pasteIndex) => {
    // Validate paste index
    if (typeof pasteIndex !== 'number' || pasteIndex < 0 || pasteIndex > conditions.length) {
      setError('Invalid paste location.');
      safeSetTimeout(() => setError(''), 3000);
      return;
    }
    
    // If no clipboard, automatically copy currently selected conditions
    if (!clipboard) {
      const selectedConditions = conditions
        .filter(c => c.isSelected && isRowComplete(c))
        .map(c => {
          const { id, isSelected, ...rest } = c;
          return rest;
        });
      
      if (selectedConditions.length > 0) {
        setClipboard(selectedConditions);
        setCopyNotification(`Copied ${selectedConditions.length} row${selectedConditions.length > 1 ? 's' : ''}.`);
        safeSetTimeout(() => setCopyNotification(''), 3000);
        return; // Exit early, user can click again to paste
      } else {
        setError('No conditions selected to copy.');
        safeSetTimeout(() => setError(''), 3000);
        return; // No selection, do nothing
      }
    }

    // Validate clipboard
    if (!Array.isArray(clipboard) || clipboard.length === 0) {
      setError('No conditions to paste.');
      safeSetTimeout(() => setError(''), 3000);
      return;
    }

    // Performance validation: Paste operation size
    if (clipboard.length > MAX_PASTE_CONDITIONS) {
      setError(`Cannot paste more than ${MAX_PASTE_CONDITIONS} conditions at once. Please paste in smaller batches.`);
      safeSetTimeout(() => setError(''), 5000);
      return;
    }

    // Performance validation: Total conditions after paste
    if (conditions.length + clipboard.length > MAX_CONDITIONS) {
      setError(`Cannot paste ${clipboard.length} conditions. Would exceed maximum of ${MAX_CONDITIONS} conditions.`);
      safeSetTimeout(() => setError(''), 5000);
      return;
    }

    // Paste the clipboard contents
    const newPastedConditions = clipboard.map(c => ({
      ...c,
      id: getUniqueId(),
      isSelected: false,
    }));

    const newConditions = [
      ...conditions.slice(0, pasteIndex),
      ...newPastedConditions,
      ...conditions.slice(pasteIndex)
    ];

    const numPasted = newPastedConditions.length;
    
    // Validate and update groups with bounds checking
    const updatedGroups = groups
      .filter(group => group && typeof group.start === 'number' && typeof group.end === 'number')
      .map(group => {
        let { start, end } = group;
        
        // Validate original group indices
        if (start < 0 || end < 0 || start >= conditions.length || end >= conditions.length) {
          // Invalid group, try to preserve it but may need removal
          return group;
        }
        
        // Update indices based on paste location
        if (start >= pasteIndex) {
          start += numPasted;
        }
        if (end >= pasteIndex) {
          end += numPasted;
        } else if (start < pasteIndex && end >= pasteIndex - 1) {
          end += numPasted;
        }
        
        // Validate updated indices
        if (start < 0 || end < 0 || start > end || start >= newConditions.length || end >= newConditions.length) {
          // Invalid group after paste, return null to filter out
          return null;
        }
        
        return { ...group, start, end };
      })
      .filter(group => group !== null); // Remove invalid groups

    updateState({ conditions: newConditions, groups: updatedGroups, filterName });
    setClipboard(null); // Clear clipboard after pasting
  }, [clipboard, conditions, groups, filterName, updateState, getUniqueId, safeSetTimeout]);

  const validateForSaveAndRun = () => {
    const conditionsToValidate = conditions.filter(cond => cond.object || cond.column || cond.value);
    const isAnyRowIncomplete = conditionsToValidate.some(cond => !isRowComplete(cond));
    
    if (isAnyRowIncomplete) {
      setError("Please complete or clear all partially filled condition rows.");
      return false;
    }
    
    setError("");
    return true;
  }

  const handleSave = useCallback(() => {
    if (!validateForSaveAndRun()) return;

    const forbiddenChars = /[<>"]/;
    if (forbiddenChars.test(filterName)) {
      setError("Filter name contains invalid characters.");
      return;
    }

    if (!filterName.trim()) {
      setError("Filter name cannot be blank.");
      return;
    }

    // Performance validation: Filter name length
    if (filterName.length > MAX_FILTER_NAME_LENGTH) {
      setError(`Filter name is too long. Maximum length is ${MAX_FILTER_NAME_LENGTH} characters.`);
      return;
    }

    // Performance validation: SQL query length before save
    if (editableQuery.length > MAX_SQL_QUERY_LENGTH) {
      setError(`SQL query is too long (${editableQuery.length} characters). Maximum allowed is ${MAX_SQL_QUERY_LENGTH} characters. Please reduce the number of conditions or groups.`);
      return;
    }

    console.log("Save clicked!", { filterName, conditions, query: editableQuery });
  }, [validateForSaveAndRun, filterName, conditions, editableQuery]);

  const handleRun = useCallback(() => {
    if (!validateForSaveAndRun()) return;

    // Performance validation: SQL query length before run
    if (editableQuery.length > MAX_SQL_QUERY_LENGTH) {
      setError(`SQL query is too long (${editableQuery.length} characters). Maximum allowed is ${MAX_SQL_QUERY_LENGTH} characters. Please reduce the number of conditions or groups.`);
      return;
    }

    console.log("Run clicked!", { query: editableQuery });
  }, [validateForSaveAndRun, editableQuery])

  const canGroup = useMemo(() => conditions.filter(c => c.isSelected && isRowComplete(c)).length > 1, [conditions]);
  const canRemoveGroup = useMemo(() => {
    const completedConditions = conditions.filter(isRowComplete);
    const selectedIndices = completedConditions.reduce((acc, cond, index) => {
      if (cond.isSelected) acc.push(index);
      return acc;
    }, []);

    // Fix: Check for empty array before Math.min/Math.max
    if (selectedIndices.length === 0) return false;
    
    const start = Math.min(...selectedIndices);
    const end = Math.max(...selectedIndices);
    
    // Validate indices are valid
    if (start < 0 || end < 0 || start >= completedConditions.length || end >= completedConditions.length) {
      return false;
    }
    
    return groups.some(g => g && g.start === start && g.end === end);
  }, [conditions, groups]);
  const canRemoveSelected = useMemo(() => conditions.some(c => c.isSelected), [conditions]);
  const canCopy = useMemo(() => conditions.some(c => c.isSelected && isRowComplete(c)), [conditions]);
  const canPaste = useMemo(() => clipboard && clipboard.length > 0, [clipboard]);

  return {
    // State
    conditions,
    groups,
    filterName,
    setFilterName: (name) => {
      // Security: Sanitize filter name to prevent XSS
      const sanitizedName = sanitizeFilterName(name);
      
      // Performance validation: Filter name length
      if (sanitizedName.length > MAX_FILTER_NAME_LENGTH) {
        setError(`Filter name is too long. Maximum length is ${MAX_FILTER_NAME_LENGTH} characters.`);
        safeSetTimeout(() => setError(''), 5000);
        return;
      }
      
      // Warn if name was sanitized
      if (sanitizedName !== name) {
        setError('Filter name contained invalid characters and was sanitized.');
        safeSetTimeout(() => setError(''), 5000);
      }
      
      updateState({ conditions, groups, filterName: sanitizedName });
    },
    editableQuery,
    setEditableQuery,
    error,
    setError,
    copyNotification,
    isPreviewOpen,
    setIsPreviewOpen,
    includeArchiveData,
    setIncludeArchiveData,
    focusedRowIndex,
    setFocusedRowIndex,
    rowRefs,
    scrollContainerRef,
    groupColors,
    hoveredPasteIndex,
    setHoveredPasteIndex,
    clipboard,
    isPreviewFocused,
    setIsPreviewFocused,
    isParsing,
    
    // Handlers
    handleConditionChange,
    handleAddCondition,
    handleCopySelected,
    handleCancelCopy,
    handlePaste,
    handleRemoveSelectedConditions,
    handleGroupSelected,
    handleRemoveGroup,
    handleSave,
    handleRun,
    
    // Computed
    canGroup,
    canRemoveGroup,
    canRemoveSelected,
    canCopy,
    canPaste,
    mockSchema,
    mockHierarchicalSchema,
    mockSchemaTypes,
    fieldSpecificOptions,
    operatorMap,
    isRowComplete,
    renderColoredQuery,
    generateSql: () => generateSql(conditions, groups),
    safeSetTimeout, // Expose for ValueCell to use
  };
};
