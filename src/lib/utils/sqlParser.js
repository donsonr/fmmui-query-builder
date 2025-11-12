export const parseSql = (sql, getUniqueId, operatorSqlMap, mockSchema, mockSchemaTypes, fieldSpecificOptions) => {
    const newConditions = [];
    const newGroups = [];
    const parenStack = [];
    
    const tokenizer = /((?:(?:[\w.-]+|"[^"]+")\.(?:[\w\s.-]+|"[^"]+"))\s*(?:[<>=!]+|LIKE|IN|NOT IN|CONTAINS|IS NULL|IS NOT NULL|BETWEEN|NOT BETWEEN)\s*(?:'(?:[^'\\]|\\.)*'|\([\s\S]*?\)|[\w\d.-]+(?:\s+AND\s+[\w\d.-]+)?))|\b(AND|OR)\b|(\()|(\))/gi;
    
    let tokens = [];
    let match;
    while ((match = tokenizer.exec(sql)) !== null) {
        tokens.push({
            text: match[0],
            type: match[1] ? 'condition' : match[2] ? 'logical' : match[3] ? 'open' : 'close',
            index: match.index
        });
    }
    
    if (tokens.length === 0 && sql.trim() !== "") throw new Error("Invalid query syntax.");

    let conditionIndex = 0;
    tokens.forEach(token => {
        if (token.type === 'open') {
            parenStack.push(conditionIndex);
        } else if (token.type === 'close') {
            if (parenStack.length === 0) throw new Error("Mismatched parentheses: Extra closing parenthesis found.");
            const start = parenStack.pop();
            const end = conditionIndex - 1;
            if (start <= end) {
                newGroups.push({ id: getUniqueId(), start, end });
            }
        } else if (token.type === 'condition') {
            const conditionRegex = /([\w.-]+|"[^"]+")\.([\w\s.-]+|"[^"]+")\s*(>=|<=|!=|=|>|<|LIKE|IN|NOT IN|CONTAINS|IS NULL|IS NOT NULL|BETWEEN|NOT BETWEEN)\s*((?:'(?:[^'\\]|\\.)*'|\([\s\S]*?\)|.+))/i;
            const condMatch = token.text.match(conditionRegex);
            if (!condMatch) throw new Error(`Invalid condition format near: "${token.text}"`);

            const [, rawObject, rawColumn, op, val] = condMatch;
            const object = rawObject.replace(/^"|"$/g, '');
            const column = rawColumn.trim().replace(/^"|"$/g, '');
            const upperOp = op.toUpperCase();
            let cleanValue = val.trim();
            
            // Validation: Check if object exists
            if (!mockSchema[object]) {
                throw new Error(`Object "${object}" not found.`);
            }
            
            // Validation: Check if field exists under object
            const availableFields = mockSchema[object];
            
            if (!availableFields.includes(column)) {
                throw new Error(`Field "${column}" not found under object "${object}".`);
            }
            
            // Get field type
            const fieldKey = `${object}.${column}`;
            const fieldType = mockSchemaTypes[fieldKey] || 'default';
            
            let displayOperator = upperOp;
            // Preserve original operator case for display
            const originalOperator = op;
            let operatorFound = false;
            for(const [key, value] of Object.entries(operatorSqlMap)){
                if(value === upperOp && key !== 'contains') {
                    displayOperator = key;
                    operatorFound = true;
                    break;
                }
            }
            
            // Map special cases
            const specialOperators = {
                'IS NULL': 'is null',
                'IS NOT NULL': 'is not null',
                'LIKE': 'contains',
                'CONTAINS': 'contains',
                'IN': 'in',
                'NOT IN': 'not in',
                'BETWEEN': 'between',
                'NOT BETWEEN': 'not between'
            };
            
            if (specialOperators[upperOp]) {
                displayOperator = specialOperators[upperOp];
                operatorFound = true;
            }
            
            // Validation: Check if operator is valid for field type
            if (!operatorFound) {
                // Check for comparison operators for number/date fields
                if (['>=', '<=', '!=', '=', '>', '<'].includes(upperOp)) {
                    if (fieldType === 'number' || fieldType === 'date') {
                        displayOperator = op.toLowerCase();
                        operatorFound = true;
                    }
                }
            }
            
            if (!operatorFound) {
                throw new Error(`Operator "${op}" is not valid for field "${object}.${column}".`);
            }

            if (cleanValue.startsWith("'") && cleanValue.endsWith("'")) {
                cleanValue = cleanValue.substring(1, cleanValue.length - 1).replace(/\\'/g, "'");
            }

            if ((upperOp === 'LIKE' || upperOp === 'CONTAINS') && cleanValue.startsWith('%') && cleanValue.endsWith('%')) {
                cleanValue = cleanValue.substring(1, cleanValue.length - 1);
                displayOperator = 'contains';
            }

            if (upperOp === 'IN' || upperOp === 'NOT IN') {
                // Preserve original case of values
                cleanValue = cleanValue.replace(/^\(|\)$/g, '').split(',').map(v => {
                    const trimmed = v.trim();
                    if (trimmed.startsWith("'") && trimmed.endsWith("'")) {
                        return trimmed.substring(1, trimmed.length - 1).replace(/\\'/g, "'");
                    }
                    return trimmed;
                });
                if (cleanValue.length === 1 && cleanValue[0] === '') cleanValue = [];
                
                // Validation: Check if dropdown values exist
                if (fieldType === 'dropdown' && fieldSpecificOptions[fieldKey]) {
                    const validOptions = fieldSpecificOptions[fieldKey];
                    const invalidValues = cleanValue.filter(v => !validOptions.includes(v));
                    if (invalidValues.length > 0) {
                        throw new Error(`Invalid values for "${object}.${column}": ${invalidValues.join(', ')}.`);
                    }
                }
            }
            
            // Validation: Date format
            if (fieldType === 'date') {
                if (['between', 'not between'].includes(displayOperator)) {
                    if (!cleanValue.includes(' AND ')) {
                        throw new Error(`Date range operator requires format: 'YYYY-MM-DD' AND 'YYYY-MM-DD'.`);
                    }
                } else if (['on', 'on or before', 'on or after'].includes(displayOperator)) {
                    // Validate date format YYYY-MM-DD
                    const dateRegex = /^\d{4}-\d{2}-\d{2}(\s+\d{2}:\d{2}:\d{2})?$/;
                    if (!dateRegex.test(cleanValue)) {
                        throw new Error(`Invalid date format for "${object}.${column}". Expected format: YYYY-MM-DD.`);
                    }
                }
            }

            newConditions.push({
                id: getUniqueId(),
                object,
                column,
                operator: displayOperator,
                value: cleanValue,
                grouping: 'AND',
                isSelected: false,
            });
            conditionIndex++;
        } else if (token.type === 'logical') {
            if (newConditions.length > 0) {
                newConditions[newConditions.length - 1].grouping = token.text.toUpperCase();
            }
        }
    });

    if (parenStack.length > 0) throw new Error("Mismatched parentheses: Missing closing parenthesis.");

    return { conditions: newConditions, groups: newGroups };
};
