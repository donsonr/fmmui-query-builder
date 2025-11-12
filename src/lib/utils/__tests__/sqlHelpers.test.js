import { isRowComplete, quoteIdentifier, escapeSqlString, safeStringValue } from '../sqlHelpers';

describe('sqlHelpers', () => {
  describe('isRowComplete', () => {
    it('should return false for null/undefined condition', () => {
      expect(isRowComplete(null)).toBe(false);
      expect(isRowComplete(undefined)).toBe(false);
    });

    it('should return false for missing required fields', () => {
      expect(isRowComplete({})).toBe(false);
      expect(isRowComplete({ object: 'Users' })).toBe(false);
      expect(isRowComplete({ object: 'Users', column: 'Email' })).toBe(false);
    });

    it('should validate "is null" operator correctly', () => {
      expect(isRowComplete({
        object: 'Users',
        column: 'Email',
        operator: 'is null',
        value: 'Yes'
      })).toBe(true);

      expect(isRowComplete({
        object: 'Users',
        column: 'Email',
        operator: 'is null',
        value: 'No'
      })).toBe(true);

      expect(isRowComplete({
        object: 'Users',
        column: 'Email',
        operator: 'is null',
        value: ''
      })).toBe(false);
    });

    it('should validate array values', () => {
      expect(isRowComplete({
        object: 'Users',
        column: 'Status',
        operator: 'in',
        value: ['Active', 'Pending']
      })).toBe(true);

      expect(isRowComplete({
        object: 'Users',
        column: 'Status',
        operator: 'in',
        value: []
      })).toBe(false);
    });

    it('should validate date period objects', () => {
      expect(isRowComplete({
        object: 'Tickets',
        column: 'Created Date',
        operator: 'in',
        value: { period: 'Current', n: 1, unit: 'Days' }
      })).toBe(true);

      expect(isRowComplete({
        object: 'Tickets',
        column: 'Created Date',
        operator: 'in',
        value: { period: 'Current' }
      })).toBe(false);

      expect(isRowComplete({
        object: 'Tickets',
        column: 'Created Date',
        operator: 'in',
        value: { period: 'Last', n: 5, unit: 'Days' }
      })).toBe(true);
    });

    it('should validate date range objects', () => {
      expect(isRowComplete({
        object: 'Tickets',
        column: 'Created Date',
        operator: 'between',
        value: {
          start: { date: '2024-01-01', time: '09:00' },
          end: { date: '2024-12-31', time: '18:00' }
        }
      })).toBe(true);

      expect(isRowComplete({
        object: 'Tickets',
        column: 'Created Date',
        operator: 'between',
        value: {
          start: { date: '' },
          end: { date: '2024-12-31' }
        }
      })).toBe(false);
    });

    it('should validate single date objects', () => {
      expect(isRowComplete({
        object: 'Tickets',
        column: 'Created Date',
        operator: 'on',
        value: { date: '2024-01-01', time: null }
      })).toBe(true);

      expect(isRowComplete({
        object: 'Tickets',
        column: 'Created Date',
        operator: 'on',
        value: { date: '' }
      })).toBe(false);
    });

    it('should validate string values', () => {
      expect(isRowComplete({
        object: 'Users',
        column: 'Email',
        operator: '=',
        value: 'test@example.com'
      })).toBe(true);

      expect(isRowComplete({
        object: 'Users',
        column: 'Email',
        operator: '=',
        value: ''
      })).toBe(false);
    });
  });

  describe('quoteIdentifier', () => {
    it('should quote valid identifiers', () => {
      expect(quoteIdentifier('Users')).toBe('"Users"');
      expect(quoteIdentifier('Email Address')).toBe('"Email Address"');
    });

    it('should handle null/undefined', () => {
      expect(quoteIdentifier(null)).toBe(null);
      expect(quoteIdentifier(undefined)).toBe(undefined);
      expect(quoteIdentifier('')).toBe('');
    });
  });

  describe('escapeSqlString', () => {
    it('should escape single quotes', () => {
      expect(escapeSqlString("test'value")).toBe("test''value");
      expect(escapeSqlString("O'Brien")).toBe("O''Brien");
      expect(escapeSqlString("'")).toBe("''");
    });

    it('should handle null/undefined', () => {
      expect(escapeSqlString(null)).toBe('');
      expect(escapeSqlString(undefined)).toBe('');
    });

    it('should convert non-strings to strings', () => {
      expect(escapeSqlString(123)).toBe('123');
      expect(escapeSqlString(true)).toBe('true');
    });

    it('should prevent SQL injection attempts', () => {
      const malicious = "'; DROP TABLE users; --";
      const escaped = escapeSqlString(malicious);
      // The escaped string contains the text but with single quote escaped (doubled)
      expect(escaped).toBe("''; DROP TABLE users; --");
      // The text "DROP TABLE" is present but safely escaped, so it won't execute
      expect(escaped).toContain("DROP TABLE");
      // Key protection: single quote is escaped (doubled)
      expect(escaped).toMatch(/^''/);
    });
  });

  describe('safeStringValue', () => {
    it('should convert values to strings', () => {
      expect(safeStringValue(123)).toBe('123');
      expect(safeStringValue(true)).toBe('true');
      expect(safeStringValue(false)).toBe('false');
      expect(safeStringValue({})).toBe('[object Object]');
    });

    it('should handle null/undefined', () => {
      expect(safeStringValue(null)).toBe('');
      expect(safeStringValue(undefined)).toBe('');
    });

    it('should preserve strings', () => {
      expect(safeStringValue('test')).toBe('test');
      expect(safeStringValue('')).toBe('');
    });
  });
});

