export const isRowComplete = (condition) => {
    if (!condition || !condition.object || !condition.column || !condition.operator) {
        return false;
    }
    
    const operator = condition.operator.toLowerCase();
    if (operator === 'is null') {
        return condition.value === 'Yes' || condition.value === 'No';
    }
    
    if (Array.isArray(condition.value)) {
        return condition.value.length > 0;
    }

    if (typeof condition.value === 'object' && condition.value !== null) {
        if (condition.value.hasOwnProperty('period')) {
            const { period, n, unit } = condition.value;
            if (!period || !unit) return false;
            if (period !== 'Current' && (n === undefined || n < 1)) return false;
            return true;
        }
        if (condition.value.hasOwnProperty('start')) {
            return !!(condition.value.start?.date && condition.value.end?.date);
        }
        if (condition.value.hasOwnProperty('date')) {
            return !!condition.value.date;
        }
    }

    return condition.value !== undefined && condition.value !== null && condition.value !== '';
};

export const quoteIdentifier = (name) => {
    if (!name) return name;
    return `"${name}"`;
};

/**
 * Escapes SQL string values to prevent SQL injection
 * @param {any} value - Value to escape
 * @returns {string} Escaped SQL string
 */
export const escapeSqlString = (value) => {
    if (value === null || value === undefined) return '';
    const str = String(value);
    // Escape single quotes by doubling them (SQL standard)
    return str.replace(/'/g, "''");
};

/**
 * Safely converts value to string for SQL
 * @param {any} value - Value to convert
 * @returns {string} Safe string representation
 */
export const safeStringValue = (value) => {
    if (value === null || value === undefined) return '';
    return String(value);
};

/**
 * Sanitizes filter name to prevent XSS and HTML injection
 * @param {string} name - Filter name to sanitize
 * @returns {string} Sanitized filter name
 */
export const sanitizeFilterName = (name) => {
    if (!name || typeof name !== 'string') return '';
    
    // Remove HTML tags
    let sanitized = name.replace(/<[^>]*>/g, '');
    
    // Escape HTML entities
    sanitized = sanitized
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#x27;');
    
    // Remove invalid characters for filter names
    sanitized = sanitized.replace(/[<>"]/g, '');
    
    return sanitized.trim();
};