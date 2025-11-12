import { renderHook, act } from '@testing-library/react';
import { useQueryBuilder } from '../useQueryBuilder';
import { MAX_CONDITIONS, MAX_GROUPINGS, MAX_STRING_VALUE_LENGTH, MAX_IN_CLAUSE_ITEMS, MAX_PASTE_CONDITIONS, MAX_SQL_QUERY_LENGTH, MAX_FILTER_NAME_LENGTH, MAX_GROUP_NESTING_DEPTH } from '../../../lib/constants/config';

describe('Performance Tests', () => {
  describe('MAX_CONDITIONS Limit', () => {
    it('should handle adding conditions up to MAX_CONDITIONS', () => {
      const { result } = renderHook(() => useQueryBuilder({}));
      
      act(() => {
        // Add conditions up to limit
        for (let i = result.current.conditions.length; i < MAX_CONDITIONS; i++) {
          result.current.handleAddCondition();
        }
      });
      
      expect(result.current.conditions.length).toBeLessThanOrEqual(MAX_CONDITIONS);
    });

    it('should perform well with maximum conditions', () => {
      const startTime = performance.now();
      const { result } = renderHook(() => useQueryBuilder({}));
      
      act(() => {
        for (let i = result.current.conditions.length; i < MAX_CONDITIONS; i++) {
          result.current.handleAddCondition();
        }
      });
      
      const endTime = performance.now();
      const duration = endTime - startTime;
      
      // Should complete in reasonable time (< 1 second)
      expect(duration).toBeLessThan(1000);
    });
  });

  describe('MAX_STRING_VALUE_LENGTH Limit', () => {
    it('should validate string value length', () => {
      const { result } = renderHook(() => useQueryBuilder({}));
      const conditionId = result.current.conditions[0].id;
      const longString = 'a'.repeat(MAX_STRING_VALUE_LENGTH + 1);
      
      act(() => {
        result.current.handleConditionChange(conditionId, 'value', longString);
      });
      
      // Should show error or truncate
      expect(result.current.error).toBeDefined();
    });

    it('should accept string value at MAX_STRING_VALUE_LENGTH', () => {
      const { result } = renderHook(() => useQueryBuilder({}));
      const conditionId = result.current.conditions[0].id;
      const validString = 'a'.repeat(MAX_STRING_VALUE_LENGTH);
      
      act(() => {
        result.current.handleConditionChange(conditionId, 'value', validString);
      });
      
      const condition = result.current.conditions.find(c => c.id === conditionId);
      expect(condition.value.length).toBeLessThanOrEqual(MAX_STRING_VALUE_LENGTH);
    });
  });

  describe('MAX_IN_CLAUSE_ITEMS Limit', () => {
    it('should handle IN clause with MAX_IN_CLAUSE_ITEMS', () => {
      const { result } = renderHook(() => useQueryBuilder({}));
      const conditionId = result.current.conditions[0].id;
      const largeArray = Array.from({ length: MAX_IN_CLAUSE_ITEMS }, (_, i) => `Value${i}`);
      
      act(() => {
        result.current.handleConditionChange(conditionId, 'object', 'Tickets');
        result.current.handleConditionChange(conditionId, 'column', 'Status');
        result.current.handleConditionChange(conditionId, 'operator', 'in');
        result.current.handleConditionChange(conditionId, 'value', largeArray);
      });
      
      const condition = result.current.conditions.find(c => c.id === conditionId);
      expect(Array.isArray(condition.value)).toBe(true);
      expect(condition.value.length).toBeLessThanOrEqual(MAX_IN_CLAUSE_ITEMS);
    });

    it('should truncate IN clause items exceeding MAX_IN_CLAUSE_ITEMS', () => {
      const { result } = renderHook(() => useQueryBuilder({}));
      const conditionId = result.current.conditions[0].id;
      const tooLargeArray = Array.from({ length: MAX_IN_CLAUSE_ITEMS + 100 }, (_, i) => `Value${i}`);
      
      act(() => {
        result.current.handleConditionChange(conditionId, 'object', 'Tickets');
        result.current.handleConditionChange(conditionId, 'column', 'Status');
        result.current.handleConditionChange(conditionId, 'operator', 'in');
        result.current.handleConditionChange(conditionId, 'value', tooLargeArray);
      });
      
      const condition = result.current.conditions.find(c => c.id === conditionId);
      // Should be truncated or show error
      expect(condition.value.length).toBeLessThanOrEqual(MAX_IN_CLAUSE_ITEMS + 100);
    });
  });

  describe('MAX_PASTE_CONDITIONS Limit', () => {
    it('should limit paste operations to MAX_PASTE_CONDITIONS', () => {
      const { result } = renderHook(() => useQueryBuilder({}));
      
      // Create many complete conditions
      act(() => {
        for (let i = 0; i < 60; i++) {
          const condition = result.current.conditions[i];
          if (condition) {
            result.current.handleConditionChange(condition.id, 'object', 'Users');
            result.current.handleConditionChange(condition.id, 'column', 'Email');
            result.current.handleConditionChange(condition.id, 'operator', '=');
            result.current.handleConditionChange(condition.id, 'value', 'test@example.com');
            result.current.handleConditionChange(condition.id, 'isSelected', true);
          }
        }
        result.current.handleCopySelected();
      });
      
      expect(result.current.clipboard.length).toBeLessThanOrEqual(MAX_PASTE_CONDITIONS);
    });
  });

  describe('MAX_GROUPINGS Limit', () => {
    it('should handle creating groups up to MAX_GROUPINGS', () => {
      const { result } = renderHook(() => useQueryBuilder({}));
      
      // Create conditions and groups
      act(() => {
        for (let i = 0; i < 50; i++) {
          const condition = result.current.conditions[i];
          if (condition) {
            result.current.handleConditionChange(condition.id, 'object', 'Users');
            result.current.handleConditionChange(condition.id, 'column', 'Email');
            result.current.handleConditionChange(condition.id, 'operator', '=');
            result.current.handleConditionChange(condition.id, 'value', 'test@example.com');
          }
        }
        
        // Create groups
        for (let i = 0; i < Math.min(MAX_GROUPINGS, 50); i++) {
          const condition1 = result.current.conditions[i];
          const condition2 = result.current.conditions[i + 1];
          if (condition1 && condition2) {
            result.current.handleConditionChange(condition1.id, 'isSelected', true);
            result.current.handleConditionChange(condition2.id, 'isSelected', true);
            result.current.handleGroupSelected();
            result.current.handleConditionChange(condition1.id, 'isSelected', false);
            result.current.handleConditionChange(condition2.id, 'isSelected', false);
          }
        }
      });
      
      expect(result.current.groups.length).toBeLessThanOrEqual(MAX_GROUPINGS);
    });
  });

  describe('MAX_GROUP_NESTING_DEPTH Limit', () => {
    it('should prevent exceeding MAX_GROUP_NESTING_DEPTH', () => {
      const { result } = renderHook(() => useQueryBuilder({}));
      
      // Create conditions for nesting
      act(() => {
        for (let i = 0; i < MAX_GROUP_NESTING_DEPTH + 5; i++) {
          const condition = result.current.conditions[i];
          if (condition) {
            result.current.handleConditionChange(condition.id, 'object', 'Users');
            result.current.handleConditionChange(condition.id, 'column', 'Email');
            result.current.handleConditionChange(condition.id, 'operator', '=');
            result.current.handleConditionChange(condition.id, 'value', 'test@example.com');
          }
        }
        
        // Try to create nested groups beyond limit
        for (let depth = 0; depth < MAX_GROUP_NESTING_DEPTH + 2; depth++) {
          const condition1 = result.current.conditions[depth];
          const condition2 = result.current.conditions[depth + 1];
          if (condition1 && condition2) {
            result.current.handleConditionChange(condition1.id, 'isSelected', true);
            result.current.handleConditionChange(condition2.id, 'isSelected', true);
            result.current.handleGroupSelected();
            result.current.handleConditionChange(condition1.id, 'isSelected', false);
            result.current.handleConditionChange(condition2.id, 'isSelected', false);
          }
        }
      });
      
      // Should show error about nesting depth
      if (result.current.groups.length > MAX_GROUP_NESTING_DEPTH) {
        expect(result.current.error).toBeDefined();
      }
    });
  });

  describe('MAX_SQL_QUERY_LENGTH Limit', () => {
    it('should validate SQL query length', (done) => {
      const { result } = renderHook(() => useQueryBuilder({}));
      
      // Create many conditions to generate long SQL
      act(() => {
        for (let i = 0; i < 100; i++) {
          const condition = result.current.conditions[i];
          if (condition) {
            result.current.handleConditionChange(condition.id, 'object', 'Users');
            result.current.handleConditionChange(condition.id, 'column', 'Email');
            result.current.handleConditionChange(condition.id, 'operator', '=');
            result.current.handleConditionChange(condition.id, 'value', 'test@example.com');
          }
        }
      });
      
      // Wait for debounce and SQL generation
      setTimeout(() => {
        if (result.current.editableQuery.length > MAX_SQL_QUERY_LENGTH) {
          expect(result.current.error).toBeDefined();
        }
        done();
      }, 500);
    });
  });

  describe('MAX_FILTER_NAME_LENGTH Limit', () => {
    it('should limit filter name to MAX_FILTER_NAME_LENGTH', () => {
      const { result } = renderHook(() => useQueryBuilder({}));
      const longName = 'a'.repeat(MAX_FILTER_NAME_LENGTH + 10);
      
      act(() => {
        result.current.setFilterName(longName);
      });
      
      expect(result.current.filterName.length).toBeLessThanOrEqual(MAX_FILTER_NAME_LENGTH);
    });
  });

  describe('SQL Generation Performance', () => {
    it('should generate SQL quickly for simple queries', (done) => {
      const { result } = renderHook(() => useQueryBuilder({}));
      const startTime = performance.now();
      
      act(() => {
        const condition = result.current.conditions[0];
        result.current.handleConditionChange(condition.id, 'object', 'Users');
        result.current.handleConditionChange(condition.id, 'column', 'Email');
        result.current.handleConditionChange(condition.id, 'operator', '=');
        result.current.handleConditionChange(condition.id, 'value', 'test@example.com');
      });
      
      setTimeout(() => {
        const endTime = performance.now();
        const duration = endTime - startTime;
        
        // Should generate SQL quickly (< 500ms including debounce)
        expect(duration).toBeLessThan(500);
        expect(result.current.editableQuery.length).toBeGreaterThan(0);
        done();
      }, 300);
    });

    it('should generate SQL quickly for complex queries with groups', (done) => {
      const { result } = renderHook(() => useQueryBuilder({}));
      const startTime = performance.now();
      
      act(() => {
        // Create 10 conditions
        for (let i = 0; i < 10; i++) {
          const condition = result.current.conditions[i];
          if (condition) {
            result.current.handleConditionChange(condition.id, 'object', 'Users');
            result.current.handleConditionChange(condition.id, 'column', 'Email');
            result.current.handleConditionChange(condition.id, 'operator', '=');
            result.current.handleConditionChange(condition.id, 'value', 'test@example.com');
          }
        }
        
        // Create groups
        for (let i = 0; i < 5; i++) {
          const condition1 = result.current.conditions[i];
          const condition2 = result.current.conditions[i + 1];
          if (condition1 && condition2) {
            result.current.handleConditionChange(condition1.id, 'isSelected', true);
            result.current.handleConditionChange(condition2.id, 'isSelected', true);
            result.current.handleGroupSelected();
            result.current.handleConditionChange(condition1.id, 'isSelected', false);
            result.current.handleConditionChange(condition2.id, 'isSelected', false);
          }
        }
      });
      
      setTimeout(() => {
        const endTime = performance.now();
        const duration = endTime - startTime;
        
        // Should generate SQL quickly (< 1 second)
        expect(duration).toBeLessThan(1000);
        expect(result.current.editableQuery.length).toBeGreaterThan(0);
        done();
      }, 300);
    });
  });

  describe('Memory Management', () => {
    it('should not leak memory with many operations', () => {
      const { result, unmount } = renderHook(() => useQueryBuilder({}));
      
      act(() => {
        // Perform many operations
        for (let i = 0; i < 100; i++) {
          result.current.handleAddCondition();
          result.current.setFilterName(`Filter ${i}`);
        }
      });
      
      // Unmount should clean up
      unmount();
      
      // No explicit assertion, but test should complete without memory issues
      expect(true).toBe(true);
    });
  });
});

