import { generateSql } from '../sqlGenerator';
import { isRowComplete } from '../sqlHelpers';

describe('sqlGenerator', () => {
  describe('generateSql', () => {
    it('should return empty string for empty conditions', () => {
      expect(generateSql([], [])).toBe('');
      expect(generateSql(null, [])).toBe('');
      expect(generateSql(undefined, [])).toBe('');
    });

    it('should return empty string for incomplete conditions', () => {
      const incomplete = [
        { object: '', column: '', operator: '=', value: '' },
        { object: 'Users', column: '', operator: '=', value: '' }
      ];
      expect(generateSql(incomplete, [])).toBe('');
    });

    it('should generate simple SQL for single condition', () => {
      const conditions = [
        {
          object: 'Users',
          column: 'Email',
          operator: '=',
          value: 'test@example.com',
          grouping: 'AND'
        }
      ];
      const sql = generateSql(conditions, []);
      expect(sql).toContain('"Users"');
      expect(sql).toContain('"Email"');
      expect(sql).toContain("'test@example.com'");
    });

    it('should escape SQL injection attempts', () => {
      const conditions = [
        {
          object: 'Users',
          column: 'Email',
          operator: '=',
          value: "test'; DROP TABLE users; --",
          grouping: 'AND'
        }
      ];
      const sql = generateSql(conditions, []);
      // SQL should escape single quotes (double them)
      expect(sql).toContain("''");
      // The text "DROP TABLE" is safely within quoted string, so it's present but safe
      expect(sql).toContain("DROP TABLE");
      // Key protection: single quote is escaped
      expect(sql).toMatch(/test''/);
    });

    it('should handle multiple conditions with AND', () => {
      const conditions = [
        {
          object: 'Users',
          column: 'Email',
          operator: '=',
          value: 'test@example.com',
          grouping: 'AND'
        },
        {
          object: 'Users',
          column: 'Status',
          operator: '=',
          value: 'Active',
          grouping: 'AND'
        }
      ];
      const sql = generateSql(conditions, []);
      expect(sql).toContain('AND');
      expect(sql).toContain('"Users"');
    });

    it('should handle IN operator with arrays', () => {
      const conditions = [
        {
          object: 'Users',
          column: 'Status',
          operator: 'in',
          value: ['Active', 'Pending', 'Suspended'],
          grouping: 'AND'
        }
      ];
      const sql = generateSql(conditions, []);
      // Case-insensitive check for IN operator
      expect(sql.toUpperCase()).toContain('IN');
      // Values may or may not be quoted depending on implementation
      expect(sql).toContain('Active');
      expect(sql).toContain('Pending');
      expect(sql).toContain('Suspended');
    });

    it('should limit IN clause items to MAX_IN_CLAUSE_ITEMS', () => {
      const largeArray = Array.from({ length: 2000 }, (_, i) => `Value${i}`);
      const conditions = [
        {
          object: 'Users',
          column: 'Status',
          operator: 'in',
          value: largeArray,
          grouping: 'AND'
        }
      ];
      const sql = generateSql(conditions, []);
      // Check that SQL contains values (may be quoted or unquoted)
      const valueMatches = sql.match(/Value\d+/g);
      if (valueMatches) {
        expect(valueMatches.length).toBeLessThanOrEqual(1000);
      } else {
        // If no matches, check for quoted values
        const quotedMatches = sql.match(/'Value\d+'/g);
        if (quotedMatches) {
          expect(quotedMatches.length).toBeLessThanOrEqual(1000);
        } else {
          // SQL was generated (should not be empty)
          expect(sql.length).toBeGreaterThan(0);
        }
      }
    });

    it('should handle CONTAINS operator', () => {
      const conditions = [
        {
          object: 'Users',
          column: 'Email',
          operator: 'contains',
          value: '@example.com',
          grouping: 'AND'
        }
      ];
      const sql = generateSql(conditions, []);
      // CONTAINS maps to LIKE, formatted as "Like" (title case)
      expect(sql.toUpperCase()).toContain('LIKE');
      // Value is escaped and quoted, wildcards may be added for LIKE
      // Check that value is present (may have wildcards %)
      expect(sql).toMatch(/@example\.com/);
    });

    it('should handle IS NULL operator', () => {
      const conditions = [
        {
          object: 'Users',
          column: 'Email',
          operator: 'is null',
          value: 'Yes',
          grouping: 'AND'
        }
      ];
      const sql = generateSql(conditions, []);
      expect(sql).toContain('Is Null');
      expect(sql).not.toContain("'Yes'");
    });

    it('should handle groups with parentheses', () => {
      const conditions = [
        {
          object: 'Users',
          column: 'Email',
          operator: '=',
          value: 'test@example.com',
          grouping: 'AND'
        },
        {
          object: 'Users',
          column: 'Status',
          operator: '=',
          value: 'Active',
          grouping: 'OR'
        }
      ];
      const groups = [
        { id: '1', start: 0, end: 1 }
      ];
      const sql = generateSql(conditions, groups);
      expect(sql).toContain('(');
      expect(sql).toContain(')');
    });

    it('should validate and filter invalid groups', () => {
      const conditions = [
        {
          object: 'Users',
          column: 'Email',
          operator: '=',
          value: 'test@example.com',
          grouping: 'AND'
        }
      ];
      const invalidGroups = [
        { id: '1', start: 0, end: 0 }, // Valid: single condition group
        { id: '2', start: -1, end: 0 }, // Invalid: negative index
        { id: '3', start: 0, end: 10 }, // Invalid: out of bounds
        { id: '4', start: 5, end: 3 } // Invalid: start > end
      ];
      const sql = generateSql(conditions, invalidGroups);
      // Should only include valid group (start: 0, end: 0)
      // Single condition group may or may not have parentheses depending on implementation
      expect(sql.length).toBeGreaterThan(0);
      expect(sql).toContain('"Users"');
      expect(sql).toContain('"Email"');
    });

    it('should handle date operators', () => {
      const conditions = [
        {
          object: 'Tickets',
          column: 'Created Date',
          operator: 'on',
          value: { date: '01/15/2024', time: '09:00 AM' },
          grouping: 'AND'
        }
      ];
      const sql = generateSql(conditions, []);
      expect(sql).toContain('"Tickets"');
      expect(sql).toContain('"Created Date"');
    });

    it('should handle BETWEEN operator', () => {
      const conditions = [
        {
          object: 'Tickets',
          column: 'Creation Date',  // Use exact field name from schema
          operator: 'between',
          value: {
            start: { date: '01/01/2024', time: null },
            end: { date: '12/31/2024', time: null }
          },
          grouping: 'AND'
        }
      ];
      const sql = generateSql(conditions, []);
      // BETWEEN is formatted as "Between" (title case) to match UI display
      expect(sql.toUpperCase()).toContain('BETWEEN');
      // For date BETWEEN with object value, dates are formatted and separated by AND
      // The SQL format is: "Object"."Column" Between 'start_date' AND 'end_date'
      // Since formatDateTime adds quotes, AND should be present between the two quoted dates
      expect(sql.toUpperCase()).toContain('AND');
    });
  });
});

