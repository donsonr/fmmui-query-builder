import { quoteIdentifier, isRowComplete, escapeSqlString, safeStringValue } from './sqlHelpers';
import { operatorSqlMap, mockSchemaTypes } from '../constants/operators';
import { calculateDateRange } from './dateHelpers';
import { MAX_IN_CLAUSE_ITEMS } from '../constants/config';

/**
 * Validates and filters groups to ensure they reference valid condition indices
 * @param {Array} groups - Array of group objects
 * @param {number} maxIndex - Maximum valid index (completedConditions.length - 1)
 * @returns {Array} Valid groups array
 */
const validateGroups = (groups, maxIndex) => {
    if (!Array.isArray(groups)) return [];
    
    return groups.filter(group => {
        // Check group exists and has required properties
        if (!group || typeof group !== 'object') return false;
        if (typeof group.start !== 'number' || typeof group.end !== 'number') return false;
        
        // Validate indices are within bounds
        if (group.start < 0 || group.end < 0) return false;
        if (group.start > maxIndex || group.end > maxIndex) return false;
        
        // Validate start <= end
        if (group.start > group.end) return false;
        
        return true;
    });
};

export const generateSql = (conditions, groups) => {
    // Validate inputs
    if (!Array.isArray(conditions)) return '';
    if (!Array.isArray(groups)) groups = [];
    
    const completedConditions = conditions.filter(isRowComplete);
    if (completedConditions.length === 0) return '';
    
    // Validate and filter groups
    const validGroups = validateGroups(groups, completedConditions.length - 1);
    
    const parens = {};
    validGroups.forEach(group => {
        // Additional safety check (already validated, but defensive)
        if (group.start < 0 || group.end < 0 || 
            group.start >= completedConditions.length || 
            group.end >= completedConditions.length) {
            return; // Skip invalid group
        }
        
        if (!parens[group.start]) parens[group.start] = '';
        if (!parens[group.end]) parens[group.end] = '';
        parens[group.start] = '(' + parens[group.start];
        parens[group.end] = parens[group.end] + ')';
    });
    
    Object.keys(parens).forEach(key => {
        const p = parens[key];
        if (p.length > 1) {
            parens[key] = p.split('').sort((a,b) => a === ')' ? 1 : -1).join('');
        }
    });
    
    let query = '';
    completedConditions.forEach((cond, index) => {
        // Validate condition exists
        if (!cond || !cond.object || !cond.column || !cond.operator) {
            return; // Skip invalid condition
        }
        
        if (index > 0) {
            // Validate previous condition exists before accessing grouping
            const prevCondition = completedConditions[index - 1];
            if (prevCondition && prevCondition.grouping) {
                query += ` ${prevCondition.grouping} `;
            } else {
                query += ` AND `; // Default fallback
            }
        }
        query += (parens[index] || '').replace(/\)/g, '');
        
        if (cond.operator && cond.operator.toLowerCase() === 'is null') {
            const nullOperator = cond.value === 'Yes' ? 'Is Null' : 'Is Not Null';
            query += `${quoteIdentifier(cond.object)}.${quoteIdentifier(cond.column)} ${nullOperator}`;
        } else {
            const sqlOperator = operatorSqlMap[cond.operator.toLowerCase()] || cond.operator.toUpperCase();
            // Format SQL operator to Title Case to match UI display
            const formattedSqlOperator = sqlOperator.replace(/\w\S*/g, (txt) => 
                txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase()
            );
            let conditionString = `${quoteIdentifier(cond.object)}.${quoteIdentifier(cond.column)} ${formattedSqlOperator}`;
            
            const fieldKey = `${cond.object}.${cond.column}`;
            const fieldType = mockSchemaTypes[fieldKey] || 'default';
            
            const formatDateTime = (value) => {
                if (typeof value !== 'object' || value === null || !value.date) {
                    // Fallback: escape and quote the value as-is
                    return `'${escapeSqlString(value)}'`;
                }
                
                // Validate date format (MM/DD/YYYY)
                const dateStr = safeStringValue(value.date);
                const dateParts = dateStr.split('/');
                
                // Validate date parts are valid numbers
                if (dateParts.length !== 3 || dateParts[2].length !== 4) {
                    // Invalid format, escape and return as-is
                    return `'${escapeSqlString(dateStr)}'`;
                }
                
                const month = parseInt(dateParts[0], 10);
                const day = parseInt(dateParts[1], 10);
                const year = parseInt(dateParts[2], 10);
                
                // Validate numeric values
                if (isNaN(month) || isNaN(day) || isNaN(year) ||
                    month < 1 || month > 12 || day < 1 || day > 31 || year < 1000) {
                    return `'${escapeSqlString(dateStr)}'`;
                }
                
                let formatted = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                
                if (value.time) {
                    const timeStr = safeStringValue(value.time);
                    const timeParts = timeStr.split(' ');
                    const timeValue = timeParts[0] || '';
                    const modifier = timeParts[1] || '';
                    
                    if (timeValue) {
                        const [hoursStr, minutesStr] = timeValue.split(':');
                        const hours = parseInt(hoursStr, 10);
                        const minutes = parseInt(minutesStr || '0', 10);
                        
                        if (!isNaN(hours) && !isNaN(minutes) && hours >= 0 && hours <= 23 && minutes >= 0 && minutes <= 59) {
                            let finalHours = hours;
                            if (modifier === 'AM' && hours === 12) {
                                finalHours = 0;
                            } else if (modifier === 'PM' && hours !== 12) {
                                finalHours = hours + 12;
                            }
                            formatted += ` ${String(finalHours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:00`;
                        } else {
                            formatted += ` 00:00:00`;
                        }
                    } else {
                        formatted += ` 00:00:00`;
                    }
                } else {
                   formatted += ` 00:00:00`;
                }
                return `'${escapeSqlString(formatted)}'`;
            };

            // Validate condition value exists
            if (cond.value === null || cond.value === undefined) {
                // Skip condition with null/undefined value (except 'is null' which is handled above)
                return; // Skip this iteration
            }
            
            if (fieldType === 'date' && typeof cond.value === 'object' && cond.value !== null) {
                if (cond.value.hasOwnProperty('start') && cond.value.hasOwnProperty('end')) {
                    const startDateTime = formatDateTime(cond.value.start);
                    const endDateTime = formatDateTime(cond.value.end);
                    conditionString += ` ${startDateTime} AND ${endDateTime}`;
                } else if (cond.value.hasOwnProperty('period')) {
                    try {
                        const { start, end } = calculateDateRange(cond.value);
                        if (start && end) {
                            const finalOp = cond.operator.toLowerCase() === 'in' ? 'BETWEEN' : 'NOT BETWEEN';
                            conditionString = `${quoteIdentifier(cond.object)}.${quoteIdentifier(cond.column)} ${finalOp} '${escapeSqlString(start)}' AND '${escapeSqlString(end)}'`;
                        }
                    } catch (error) {
                        // Invalid date range, skip condition
                        return;
                    }
                } else if (cond.value.hasOwnProperty('date')) {
                    conditionString += ` ${formatDateTime(cond.value)}`;
                } else {
                    // Invalid date object structure, skip
                    return;
                }
            } else if (sqlOperator === 'BETWEEN' || sqlOperator === 'NOT BETWEEN') {
                const valueStr = safeStringValue(cond.value);
                const parts = valueStr.split('AND').map(v => v.trim()).filter(v => v.length > 0);
                if (parts.length === 2) {
                    const [val1, val2] = parts;
                    // Don't escape here as these might be numbers or identifiers
                    conditionString += ` ${val1} And ${val2}`;
                } else {
                    // Invalid BETWEEN format, use value as-is
                    conditionString += ` ${valueStr}`;
                }
            } else if (sqlOperator === 'IN' || sqlOperator === 'NOT IN') {
                let values = [];
                if (Array.isArray(cond.value)) {
                    values = cond.value.filter(v => v !== null && v !== undefined).map(v => safeStringValue(v));
                } else if (cond.value) {
                    const valueStr = safeStringValue(cond.value);
                    values = valueStr.split(',').map(v => v.trim()).filter(v => v.length > 0);
                }
                
                if (values.length === 0) {
                    // No valid values, skip condition
                    return;
                }
                
                // Performance validation: Limit IN clause items
                if (values.length > MAX_IN_CLAUSE_ITEMS) {
                    // Truncate to limit for performance
                    values = values.slice(0, MAX_IN_CLAUSE_ITEMS);
                }
                
                const needsQuotes = fieldType === 'text' || fieldType === 'date' || fieldType === 'dropdown';
                // Escape and quote values for SQL safety
                const valuesArray = values
                    .map(v => needsQuotes ? `'${escapeSqlString(v)}'` : v)
                    .join(', ');
                conditionString = `${quoteIdentifier(cond.object)}.${quoteIdentifier(cond.column)} ${formattedSqlOperator} (${valuesArray})`;
            } else {
                let formattedValue;
                const valueStr = safeStringValue(cond.value);
                
                if (cond.operator.toLowerCase() === 'contains') {
                    // Escape SQL string for CONTAINS
                    formattedValue = `'%${escapeSqlString(valueStr)}%'`;
                } else {
                    // For text fields and dropdown fields, quote and escape the value
                    // Number fields should NOT be quoted
                    const needsQuotes = fieldType === 'text' || fieldType === 'dropdown';
                    if (needsQuotes) {
                        formattedValue = `'${escapeSqlString(valueStr)}'`;
                    } else {
                        // For numbers, validate it's a number
                        const numValue = parseFloat(valueStr);
                        formattedValue = isNaN(numValue) ? `'${escapeSqlString(valueStr)}'` : valueStr;
                    }
                }
                conditionString += ` ${formattedValue}`;
            }
            query += conditionString;
        }
        query += (parens[index] || '').replace(/\(/g, '');
    });
    
    return query;
};
