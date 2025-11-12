import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import QueryBuilder from '../QueryBuilder';
import { useQueryBuilder } from '../useQueryBuilder';

// Mock the useQueryBuilder hook
jest.mock('../useQueryBuilder');

describe('QueryBuilder Integration Tests', () => {
  const mockHandlers = {
    conditions: [
      { id: '1', object: 'Users', column: 'Email', operator: '=', value: 'test@example.com', grouping: 'AND', isSelected: false },
      { id: '2', object: '', column: '', operator: '=', value: '', grouping: 'AND', isSelected: false }
    ],
    groups: [],
    filterName: '',
    editableQuery: '"Users"."Email" = \'test@example.com\'',
    error: '',
    copyNotification: '',
    clipboard: null,
    includeArchiveData: false,
    focusedRowIndex: -1,
    groupColors: {},
    hoveredPasteIndex: null,
    isPreviewOpen: false,
    isPreviewFocused: false,
    isParsing: { current: false },
    scrollContainerRef: { current: null },
    handleAddCondition: jest.fn(),
    handleConditionChange: jest.fn(),
    handleRemoveSelectedConditions: jest.fn(),
    handleCopySelected: jest.fn(),
    handleCancelCopy: jest.fn(),
    handleGroupSelected: jest.fn(),
    handleRemoveGroup: jest.fn(),
    handlePaste: jest.fn(),
    setFilterName: jest.fn(),
    handleSave: jest.fn(),
    handleRun: jest.fn(),
    setIncludeArchiveData: jest.fn(),
    setFocusedRowIndex: jest.fn(),
    setHoveredPasteIndex: jest.fn(),
    setIsPreviewOpen: jest.fn(),
    setIsPreviewFocused: jest.fn(),
    setEditableQuery: jest.fn(),
    setError: jest.fn(),
    renderColoredQuery: jest.fn((query) => query),
    isRowComplete: jest.fn((condition) => {
      return condition.object && condition.column && condition.operator && condition.value;
    }),
    canCopy: false,
    canGroup: false,
    canRemoveGroup: false,
    canRemoveSelected: false,
    canPaste: false,
    operatorMap: {
      text: ['=', 'contains', 'is null'],
      number: ['=', '>', '<'],
      date: ['on', 'between'],
      dropdown: ['in', 'not in'],
      default: ['=', 'contains']
    },
    mockSchemaTypes: {
      'Users.Email': 'text',
      'Tickets.Status': 'dropdown'
    },
    mockSchema: {},
    mockHierarchicalSchema: {},
    fieldSpecificOptions: {},
    rowRefs: { current: new Map() },
    safeSetTimeout: jest.fn((callback, delay) => setTimeout(callback, delay)),
    generateSql: jest.fn(() => '"Users"."Email" = \'test@example.com\'')
  };

  beforeEach(() => {
    useQueryBuilder.mockReturnValue(mockHandlers);
    jest.clearAllMocks();
  });

  describe('Component Rendering', () => {
    it('should render QueryBuilder component', () => {
      render(<QueryBuilder />);
      
      expect(screen.getByRole('application', { name: /query builder/i })).toBeInTheDocument();
    });

    it('should render ActionBar', () => {
      render(<QueryBuilder />);
      
      expect(screen.getByRole('toolbar', { name: /define conditions toolbar/i })).toBeInTheDocument();
    });

    it('should render ConditionsTable', () => {
      render(<QueryBuilder />);
      
      expect(screen.getByRole('region', { name: /query conditions table/i })).toBeInTheDocument();
    });

    it('should render FooterSection', () => {
      render(<QueryBuilder />);
      
      expect(screen.getByRole('contentinfo', { name: /query builder footer/i })).toBeInTheDocument();
    });

    it('should render skip links for accessibility', () => {
      render(<QueryBuilder />);
      
      expect(screen.getByRole('navigation', { name: /skip links/i })).toBeInTheDocument();
      expect(screen.getByText(/skip to toolbar/i)).toBeInTheDocument();
      expect(screen.getByText(/skip to conditions table/i)).toBeInTheDocument();
      expect(screen.getByText(/skip to footer actions/i)).toBeInTheDocument();
    });
  });

  describe('ActionBar Integration', () => {
    it('should call handleAddCondition when Add button is clicked', () => {
      render(<QueryBuilder />);
      
      const addButton = screen.getByRole('button', { name: /add condition/i });
      fireEvent.click(addButton);
      
      expect(mockHandlers.handleAddCondition).toHaveBeenCalledTimes(1);
    });

    it('should call handleCopySelected when Copy button is clicked', () => {
      mockHandlers.canCopy = true;
      render(<QueryBuilder />);
      
      const copyButton = screen.getByRole('button', { name: /copy selected rows/i });
      fireEvent.click(copyButton);
      
      expect(mockHandlers.handleCopySelected).toHaveBeenCalledTimes(1);
    });

    it('should disable Copy button when canCopy is false', () => {
      mockHandlers.canCopy = false;
      render(<QueryBuilder />);
      
      const copyButton = screen.getByRole('button', { name: /copy selected rows/i });
      expect(copyButton).toBeDisabled();
    });

    it('should call handleGroupSelected when Group button is clicked', () => {
      mockHandlers.canGroup = true;
      render(<QueryBuilder />);
      
      const groupButton = screen.getByRole('button', { name: /group selected conditions/i });
      fireEvent.click(groupButton);
      
      expect(mockHandlers.handleGroupSelected).toHaveBeenCalledTimes(1);
    });

    it('should call handleRemoveSelectedConditions when Delete button is clicked', () => {
      mockHandlers.canRemoveSelected = true;
      render(<QueryBuilder />);
      
      const deleteButton = screen.getByRole('button', { name: /delete selected rows/i });
      fireEvent.click(deleteButton);
      
      expect(mockHandlers.handleRemoveSelectedConditions).toHaveBeenCalledTimes(1);
    });

    it('should toggle includeArchiveData when archive button is clicked', () => {
      render(<QueryBuilder />);
      
      const archiveButton = screen.getByRole('button', { name: /include archive data/i });
      fireEvent.click(archiveButton);
      
      expect(mockHandlers.setIncludeArchiveData).toHaveBeenCalledWith(true);
    });
  });

  describe('FooterSection Integration', () => {
    it('should call setFilterName when filter name input changes', () => {
      render(<QueryBuilder />);
      
      const filterNameInput = screen.getByLabelText(/filter name input/i);
      fireEvent.change(filterNameInput, { target: { value: 'Test Filter' } });
      
      expect(mockHandlers.setFilterName).toHaveBeenCalledWith('Test Filter');
    });

    it('should call handleSave when Save button is clicked', () => {
      render(<QueryBuilder />);
      
      const saveButton = screen.getByRole('button', { name: /save query filter/i });
      fireEvent.click(saveButton);
      
      expect(mockHandlers.handleSave).toHaveBeenCalledTimes(1);
    });

    it('should call handleRun when Run button is clicked', () => {
      render(<QueryBuilder />);
      
      const runButton = screen.getByRole('button', { name: /run query filter/i });
      fireEvent.click(runButton);
      
      expect(mockHandlers.handleRun).toHaveBeenCalledTimes(1);
    });

    it('should disable Filter Preview button when no query', () => {
      mockHandlers.editableQuery = '';
      render(<QueryBuilder />);
      
      const previewButton = screen.getByRole('button', { name: /open filter preview/i });
      expect(previewButton).toBeDisabled();
    });

    it('should enable Filter Preview button when query exists', () => {
      mockHandlers.editableQuery = '"Users"."Email" = \'test@example.com\'';
      render(<QueryBuilder />);
      
      const previewButton = screen.getByRole('button', { name: /open filter preview/i });
      expect(previewButton).not.toBeDisabled();
    });
  });

  describe('Error Handling', () => {
    it('should display error message when error exists', () => {
      mockHandlers.error = 'Test error message';
      render(<QueryBuilder />);
      
      expect(screen.getByText('Test error message')).toBeInTheDocument();
    });

    it('should display copy notification when notification exists', () => {
      mockHandlers.copyNotification = '2 row(s) copied';
      render(<QueryBuilder />);
      
      expect(screen.getByText('2 row(s) copied')).toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('should have proper ARIA roles', () => {
      render(<QueryBuilder />);
      
      expect(screen.getByRole('application')).toBeInTheDocument();
      expect(screen.getByRole('toolbar')).toBeInTheDocument();
      expect(screen.getByRole('region')).toBeInTheDocument();
      expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    });

    it('should have skip links', () => {
      render(<QueryBuilder />);
      
      const skipLinks = screen.getByRole('navigation', { name: /skip links/i });
      expect(skipLinks).toBeInTheDocument();
    });
  });
});

