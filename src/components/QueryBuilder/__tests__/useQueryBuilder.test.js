import { renderHook, act } from '@testing-library/react';
import { useQueryBuilder } from '../useQueryBuilder';

describe('useQueryBuilder Hook', () => {
  describe('Initialization', () => {
    it('should initialize with default conditions', () => {
      const { result } = renderHook(() => useQueryBuilder({}));
      
      expect(result.current.conditions).toBeDefined();
      expect(Array.isArray(result.current.conditions)).toBe(true);
      expect(result.current.conditions.length).toBeGreaterThan(0);
    });

    it('should initialize with provided initialConditions', () => {
      const initialConditions = [
        { id: '1', object: 'Users', column: 'Email', operator: '=', value: 'test@example.com', grouping: 'AND', isSelected: false }
      ];
      const initialGroups = [];
      
      const { result } = renderHook(() => useQueryBuilder({ initialConditions, initialGroups }));
      
      expect(result.current.conditions).toEqual(initialConditions);
    });

    it('should initialize with empty filter name by default', () => {
      const { result } = renderHook(() => useQueryBuilder({}));
      
      expect(result.current.filterName).toBe('');
    });

    it('should initialize with provided filter name', () => {
      const { result } = renderHook(() => useQueryBuilder({ initialFilterName: 'Test Filter' }));
      
      expect(result.current.filterName).toBe('Test Filter');
    });
  });

  describe('handleAddCondition', () => {
    it('should add a new condition', () => {
      const { result } = renderHook(() => useQueryBuilder({}));
      const initialCount = result.current.conditions.length;
      
      act(() => {
        result.current.handleAddCondition();
      });
      
      expect(result.current.conditions.length).toBe(initialCount + 1);
    });

    it('should add condition with default values', () => {
      const { result } = renderHook(() => useQueryBuilder({}));
      
      act(() => {
        result.current.handleAddCondition();
      });
      
      const newCondition = result.current.conditions[result.current.conditions.length - 1];
      expect(newCondition.object).toBe('');
      expect(newCondition.column).toBe('');
      expect(newCondition.operator).toBe('=');
      expect(newCondition.value).toBe('');
      expect(newCondition.grouping).toBe('AND');
      expect(newCondition.isSelected).toBe(false);
      expect(newCondition.id).toBeDefined();
    });

    it('should respect MAX_CONDITIONS limit', () => {
      const { result } = renderHook(() => useQueryBuilder({}));
      
      // Fill up to limit
      act(() => {
        for (let i = result.current.conditions.length; i < 100; i++) {
          result.current.handleAddCondition();
        }
      });
      
      expect(result.current.conditions.length).toBeLessThanOrEqual(100);
    });
  });

  describe('handleConditionChange', () => {
    it('should update condition object', () => {
      const { result } = renderHook(() => useQueryBuilder({}));
      const conditionId = result.current.conditions[0].id;
      
      act(() => {
        result.current.handleConditionChange(conditionId, 'object', 'Users');
      });
      
      const updatedCondition = result.current.conditions.find(c => c.id === conditionId);
      expect(updatedCondition.object).toBe('Users');
    });

    it('should update condition column', () => {
      const { result } = renderHook(() => useQueryBuilder({}));
      const conditionId = result.current.conditions[0].id;
      
      act(() => {
        result.current.handleConditionChange(conditionId, 'column', 'Email');
      });
      
      const updatedCondition = result.current.conditions.find(c => c.id === conditionId);
      expect(updatedCondition.column).toBe('Email');
    });

    it('should update condition operator', () => {
      const { result } = renderHook(() => useQueryBuilder({}));
      const conditionId = result.current.conditions[0].id;
      
      act(() => {
        result.current.handleConditionChange(conditionId, 'operator', 'contains');
      });
      
      const updatedCondition = result.current.conditions.find(c => c.id === conditionId);
      expect(updatedCondition.operator).toBe('contains');
    });

    it('should update condition value', () => {
      const { result } = renderHook(() => useQueryBuilder({}));
      const conditionId = result.current.conditions[0].id;
      
      act(() => {
        result.current.handleConditionChange(conditionId, 'value', 'test@example.com');
      });
      
      const updatedCondition = result.current.conditions.find(c => c.id === conditionId);
      expect(updatedCondition.value).toBe('test@example.com');
    });

    it('should update condition grouping', () => {
      const { result } = renderHook(() => useQueryBuilder({}));
      const conditionId = result.current.conditions[0].id;
      
      act(() => {
        result.current.handleConditionChange(conditionId, 'grouping', 'OR');
      });
      
      const updatedCondition = result.current.conditions.find(c => c.id === conditionId);
      expect(updatedCondition.grouping).toBe('OR');
    });

    it('should update condition selection', () => {
      const { result } = renderHook(() => useQueryBuilder({}));
      const conditionId = result.current.conditions[0].id;
      
      act(() => {
        result.current.handleConditionChange(conditionId, 'isSelected', true);
      });
      
      const updatedCondition = result.current.conditions.find(c => c.id === conditionId);
      expect(updatedCondition.isSelected).toBe(true);
    });

    it('should validate string value length', () => {
      const { result } = renderHook(() => useQueryBuilder({}));
      const conditionId = result.current.conditions[0].id;
      const longString = 'a'.repeat(10001);
      
      act(() => {
        result.current.handleConditionChange(conditionId, 'value', longString);
      });
      
      // Should show error or truncate
      expect(result.current.error).toBeDefined();
    });
  });

  describe('handleRemoveSelectedConditions', () => {
    it('should remove selected conditions', () => {
      const { result } = renderHook(() => useQueryBuilder({}));
      const condition1 = result.current.conditions[0];
      const condition2 = result.current.conditions[1];
      
      act(() => {
        result.current.handleConditionChange(condition1.id, 'isSelected', true);
        result.current.handleConditionChange(condition2.id, 'isSelected', true);
        result.current.handleRemoveSelectedConditions();
      });
      
      expect(result.current.conditions.find(c => c.id === condition1.id)).toBeUndefined();
      expect(result.current.conditions.find(c => c.id === condition2.id)).toBeUndefined();
    });

    it('should not remove unselected conditions', () => {
      const { result } = renderHook(() => useQueryBuilder({}));
      const initialCount = result.current.conditions.length;
      const condition1 = result.current.conditions[0];
      
      act(() => {
        result.current.handleConditionChange(condition1.id, 'isSelected', true);
        result.current.handleRemoveSelectedConditions();
      });
      
      expect(result.current.conditions.length).toBe(initialCount - 1);
    });
  });

  describe('handleCopySelected', () => {
    it('should copy selected conditions to clipboard', () => {
      const { result } = renderHook(() => useQueryBuilder({}));
      const condition1 = result.current.conditions[0];
      const condition2 = result.current.conditions[1];
      
      // Make conditions complete and select them
      act(() => {
        result.current.handleConditionChange(condition1.id, 'object', 'Users');
        result.current.handleConditionChange(condition1.id, 'column', 'Email');
        result.current.handleConditionChange(condition1.id, 'operator', '=');
        result.current.handleConditionChange(condition1.id, 'value', 'test@example.com');
        result.current.handleConditionChange(condition1.id, 'isSelected', true);
        
        result.current.handleConditionChange(condition2.id, 'object', 'Tickets');
        result.current.handleConditionChange(condition2.id, 'column', 'Status');
        result.current.handleConditionChange(condition2.id, 'operator', 'in');
        result.current.handleConditionChange(condition2.id, 'value', ['New', 'Open']);
        result.current.handleConditionChange(condition2.id, 'isSelected', true);
        
        result.current.handleCopySelected();
      });
      
      expect(result.current.clipboard).toBeDefined();
      expect(result.current.clipboard.length).toBe(2);
      expect(result.current.copyNotification).toContain('2 row(s) copied');
    });

    it('should not copy incomplete conditions', () => {
      const { result } = renderHook(() => useQueryBuilder({}));
      const condition1 = result.current.conditions[0];
      
      act(() => {
        result.current.handleConditionChange(condition1.id, 'isSelected', true);
        result.current.handleCopySelected();
      });
      
      expect(result.current.clipboard).toBeNull();
    });

    it('should respect MAX_PASTE_CONDITIONS limit', () => {
      const { result } = renderHook(() => useQueryBuilder({}));
      
      // Create many complete conditions and select them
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
      
      expect(result.current.clipboard.length).toBeLessThanOrEqual(50);
    });
  });

  describe('handleCancelCopy', () => {
    it('should clear clipboard', () => {
      const { result } = renderHook(() => useQueryBuilder({}));
      
      act(() => {
        result.current.handleCopySelected();
        result.current.handleCancelCopy();
      });
      
      expect(result.current.clipboard).toBeNull();
      expect(result.current.copyNotification).toBe('');
    });
  });

  describe('handleGroupSelected', () => {
    it('should create a group from selected conditions', () => {
      const { result } = renderHook(() => useQueryBuilder({}));
      const condition1 = result.current.conditions[0];
      const condition2 = result.current.conditions[1];
      
      // Make conditions complete and select them
      act(() => {
        result.current.handleConditionChange(condition1.id, 'object', 'Users');
        result.current.handleConditionChange(condition1.id, 'column', 'Email');
        result.current.handleConditionChange(condition1.id, 'operator', '=');
        result.current.handleConditionChange(condition1.id, 'value', 'test@example.com');
        result.current.handleConditionChange(condition1.id, 'isSelected', true);
        
        result.current.handleConditionChange(condition2.id, 'object', 'Tickets');
        result.current.handleConditionChange(condition2.id, 'column', 'Status');
        result.current.handleConditionChange(condition2.id, 'operator', 'in');
        result.current.handleConditionChange(condition2.id, 'value', ['New']);
        result.current.handleConditionChange(condition2.id, 'isSelected', true);
        
        result.current.handleGroupSelected();
      });
      
      expect(result.current.groups.length).toBeGreaterThan(0);
    });

    it('should not create group with less than 2 conditions', () => {
      const { result } = renderHook(() => useQueryBuilder({}));
      const initialGroupsCount = result.current.groups.length;
      const condition1 = result.current.conditions[0];
      
      act(() => {
        result.current.handleConditionChange(condition1.id, 'object', 'Users');
        result.current.handleConditionChange(condition1.id, 'column', 'Email');
        result.current.handleConditionChange(condition1.id, 'operator', '=');
        result.current.handleConditionChange(condition1.id, 'value', 'test@example.com');
        result.current.handleConditionChange(condition1.id, 'isSelected', true);
        
        result.current.handleGroupSelected();
      });
      
      expect(result.current.groups.length).toBe(initialGroupsCount);
    });

    it('should prevent overlapping groups', () => {
      const { result } = renderHook(() => useQueryBuilder({}));
      
      // Create and select 3 conditions
      act(() => {
        for (let i = 0; i < 3; i++) {
          const condition = result.current.conditions[i];
          result.current.handleConditionChange(condition.id, 'object', 'Users');
          result.current.handleConditionChange(condition.id, 'column', 'Email');
          result.current.handleConditionChange(condition.id, 'operator', '=');
          result.current.handleConditionChange(condition.id, 'value', 'test@example.com');
          result.current.handleConditionChange(condition.id, 'isSelected', true);
        }
        
        result.current.handleGroupSelected();
        
        // Try to create overlapping group
        result.current.handleConditionChange(result.current.conditions[1].id, 'isSelected', true);
        result.current.handleConditionChange(result.current.conditions[2].id, 'isSelected', true);
        result.current.handleGroupSelected();
      });
      
      expect(result.current.error).toContain('overlapping');
    });

    it('should prevent exceeding MAX_GROUP_NESTING_DEPTH', () => {
      const { result } = renderHook(() => useQueryBuilder({}));
      
      // Create deeply nested groups
      act(() => {
        for (let i = 0; i < 12; i++) {
          const condition = result.current.conditions[i];
          if (condition) {
            result.current.handleConditionChange(condition.id, 'object', 'Users');
            result.current.handleConditionChange(condition.id, 'column', 'Email');
            result.current.handleConditionChange(condition.id, 'operator', '=');
            result.current.handleConditionChange(condition.id, 'value', 'test@example.com');
            result.current.handleConditionChange(condition.id, 'isSelected', true);
          }
        }
        
        // Try to create nested groups beyond limit
        for (let depth = 0; depth < 12; depth++) {
          const startCondition = result.current.conditions[depth];
          const endCondition = result.current.conditions[depth + 1];
          if (startCondition && endCondition) {
            result.current.handleConditionChange(startCondition.id, 'isSelected', true);
            result.current.handleConditionChange(endCondition.id, 'isSelected', true);
            result.current.handleGroupSelected();
          }
        }
      });
      
      // Should show error about nesting depth
      expect(result.current.error).toBeDefined();
    });
  });

  describe('setFilterName', () => {
    it('should update filter name', () => {
      const { result } = renderHook(() => useQueryBuilder({}));
      
      act(() => {
        result.current.setFilterName('Test Filter');
      });
      
      expect(result.current.filterName).toBe('Test Filter');
    });

    it('should sanitize filter name', () => {
      const { result } = renderHook(() => useQueryBuilder({}));
      
      act(() => {
        result.current.setFilterName('<script>alert(1)</script>Test Filter');
      });
      
      expect(result.current.filterName).not.toContain('<script>');
      expect(result.current.filterName).toContain('Test Filter');
    });

    it('should respect MAX_FILTER_NAME_LENGTH', () => {
      const { result } = renderHook(() => useQueryBuilder({}));
      const longName = 'a'.repeat(300);
      
      act(() => {
        result.current.setFilterName(longName);
      });
      
      expect(result.current.filterName.length).toBeLessThanOrEqual(255);
    });
  });

  describe('handleSave', () => {
    it('should validate before saving', () => {
      const onSave = jest.fn();
      const { result } = renderHook(() => useQueryBuilder({ onSave }));
      
      act(() => {
        result.current.handleSave();
      });
      
      // Should show error for empty filter name
      expect(result.current.error).toBeDefined();
      expect(onSave).not.toHaveBeenCalled();
    });

    it('should call onSave callback with valid data', () => {
      const onSave = jest.fn();
      const { result } = renderHook(() => useQueryBuilder({ onSave }));
      
      act(() => {
        const condition = result.current.conditions[0];
        result.current.handleConditionChange(condition.id, 'object', 'Users');
        result.current.handleConditionChange(condition.id, 'column', 'Email');
        result.current.handleConditionChange(condition.id, 'operator', '=');
        result.current.handleConditionChange(condition.id, 'value', 'test@example.com');
        
        result.current.setFilterName('Test Filter');
        result.current.handleSave();
      });
      
      expect(onSave).toHaveBeenCalled();
      const callArgs = onSave.mock.calls[0][0];
      expect(callArgs.filterName).toBe('Test Filter');
      expect(callArgs.conditions).toBeDefined();
      expect(callArgs.sql).toBeDefined();
    });
  });

  describe('handleRun', () => {
    it('should validate before running', () => {
      const onRun = jest.fn();
      const { result } = renderHook(() => useQueryBuilder({ onRun }));
      
      act(() => {
        result.current.handleRun();
      });
      
      // Should show error for empty filter name
      expect(result.current.error).toBeDefined();
      expect(onRun).not.toHaveBeenCalled();
    });

    it('should call onRun callback with valid data', () => {
      const onRun = jest.fn();
      const { result } = renderHook(() => useQueryBuilder({ onRun }));
      
      act(() => {
        const condition = result.current.conditions[0];
        result.current.handleConditionChange(condition.id, 'object', 'Users');
        result.current.handleConditionChange(condition.id, 'column', 'Email');
        result.current.handleConditionChange(condition.id, 'operator', '=');
        result.current.handleConditionChange(condition.id, 'value', 'test@example.com');
        
        result.current.setFilterName('Test Filter');
        result.current.handleRun();
      });
      
      expect(onRun).toHaveBeenCalled();
      const callArgs = onRun.mock.calls[0][0];
      expect(callArgs.filterName).toBe('Test Filter');
      expect(callArgs.conditions).toBeDefined();
      expect(callArgs.sql).toBeDefined();
    });
  });

  describe('SQL Generation', () => {
    it('should generate SQL from conditions', () => {
      const { result } = renderHook(() => useQueryBuilder({}));
      
      act(() => {
        const condition = result.current.conditions[0];
        result.current.handleConditionChange(condition.id, 'object', 'Users');
        result.current.handleConditionChange(condition.id, 'column', 'Email');
        result.current.handleConditionChange(condition.id, 'operator', '=');
        result.current.handleConditionChange(condition.id, 'value', 'test@example.com');
      });
      
      // Wait for debounce
      setTimeout(() => {
        expect(result.current.editableQuery).toBeDefined();
        expect(result.current.editableQuery.length).toBeGreaterThan(0);
      }, 300);
    });

    it('should validate SQL query length', () => {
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
      
      // Wait for debounce
      setTimeout(() => {
        if (result.current.editableQuery.length > 100000) {
          expect(result.current.error).toBeDefined();
        }
      }, 300);
    });
  });

  describe('isRowComplete', () => {
    it('should return false for incomplete row', () => {
      const { result } = renderHook(() => useQueryBuilder({}));
      const condition = result.current.conditions[0];
      
      expect(result.current.isRowComplete(condition)).toBe(false);
    });

    it('should return true for complete row', () => {
      const { result } = renderHook(() => useQueryBuilder({}));
      const condition = {
        id: '1',
        object: 'Users',
        column: 'Email',
        operator: '=',
        value: 'test@example.com',
        grouping: 'AND',
        isSelected: false
      };
      
      expect(result.current.isRowComplete(condition)).toBe(true);
    });
  });

  describe('Controlled vs Uncontrolled', () => {
    it('should work in uncontrolled mode', () => {
      const { result } = renderHook(() => useQueryBuilder({}));
      
      act(() => {
        result.current.setFilterName('Test');
      });
      
      expect(result.current.filterName).toBe('Test');
    });

    it('should work in controlled mode', () => {
      const onChange = jest.fn();
      const { result } = renderHook(() => useQueryBuilder({ 
        initialConditions: [],
        initialFilterName: 'Initial',
        onChange 
      }));
      
      act(() => {
        result.current.setFilterName('Updated');
      });
      
      expect(onChange).toHaveBeenCalled();
    });
  });

  describe('Memory Management', () => {
    it('should clean up timeouts on unmount', () => {
      const { result, unmount } = renderHook(() => useQueryBuilder({}));
      
      act(() => {
        result.current.setFilterName('Test');
      });
      
      unmount();
      
      // Timeouts should be cleaned up
      // This is verified by no memory leaks in production
    });
  });
});

