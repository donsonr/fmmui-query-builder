/**
 * Component Render Performance Benchmarks
 * 
 * Tests the rendering performance of various components under different conditions
 */

const React = require('react');
const { render } = require('@testing-library/react');
const { ThemeProvider, createTheme } = require('@mui/material/styles');
const IsNullValueInput = require('../../components/Inputs/IsNullValueInput').default;
const QueryBuilder = require('../../components/QueryBuilder/QueryBuilder').default;
const { measureRenderPerformance, measureExecutionTime } = require('../utils/performanceUtils');

const theme = createTheme();

/**
 * Wrapper component for testing with theme
 */
const ThemeWrapper = ({ children }) => (
  <ThemeProvider theme={theme}>
    {children}
  </ThemeProvider>
);

/**
 * Benchmark: IsNullValueInput render performance
 */
const benchmarkIsNullValueInput = async () => {
  const renderFn = async () => {
    const { unmount } = render(
      <ThemeWrapper>
        <IsNullValueInput 
          value="Yes" 
          onChange={() => {}} 
          disabled={false} 
        />
      </ThemeWrapper>
    );
    return { unmount };
  };
  
  return await measureRenderPerformance(renderFn, 100);
};

/**
 * Benchmark: QueryBuilder initial render with default conditions
 */
const benchmarkQueryBuilderInitialRender = async () => {
  const renderFn = async () => {
    const { unmount } = render(
      <ThemeWrapper>
        <QueryBuilder />
      </ThemeWrapper>
    );
    return { unmount };
  };
  
  return await measureRenderPerformance(renderFn, 10);
};

/**
 * Benchmark: QueryBuilder render with many conditions
 */
const benchmarkQueryBuilderManyConditions = async (conditionCount = 50) => {
  // Generate many conditions
  const generateConditions = () => {
    const conditions = [];
    for (let i = 0; i < conditionCount; i++) {
      conditions.push({
        id: `condition-${i}`,
        object: i % 2 === 0 ? 'Tickets' : 'Users',
        column: i % 3 === 0 ? 'Status' : 'Email',
        operator: '=',
        value: `value-${i}`,
        grouping: i % 2 === 0 ? 'AND' : 'OR',
        isSelected: false
      });
    }
    return conditions;
  };
  
  const renderFn = async () => {
    // Mock the useQueryBuilder hook to return many conditions
    jest.mock('../../components/QueryBuilder/useQueryBuilder', () => ({
      useQueryBuilder: () => ({
        conditions: generateConditions(),
        groups: [],
        filterName: 'Test Filter',
        // Add other required handlers
        handleAddCondition: jest.fn(),
        handleConditionChange: jest.fn(),
        handleRemoveSelectedConditions: jest.fn(),
        handleGroupSelected: jest.fn(),
        handleUngroupSelected: jest.fn(),
        handleCopySelected: jest.fn(),
        handlePasteConditions: jest.fn(),
        handleSave: jest.fn(),
        handleRun: jest.fn(),
        handleFilterNameChange: jest.fn(),
        isRowComplete: jest.fn(() => true),
        operatorMap: {},
        mockSchemaTypes: {},
        groupColors: {},
        sql: 'SELECT * FROM table',
        error: '',
        copyNotification: '',
        isPreviewOpen: false,
        showIsNullUI: jest.fn(),
        showDateRangeUI: jest.fn(),
        showDateTimeUI: jest.fn(),
        showDateTimeRangeUI: jest.fn(),
        renderParentheses: jest.fn(),
        isLastCompleteRow: jest.fn()
      })
    }));
    
    const { unmount } = render(
      <ThemeWrapper>
        <QueryBuilder />
      </ThemeWrapper>
    );
    return { unmount };
  };
  
  return await measureRenderPerformance(renderFn, 5);
};

/**
 * Benchmark: Component re-render performance
 */
const benchmarkComponentRerender = async () => {
  let renderCount = 0;
  
  const TestComponent = ({ value, onChange }) => {
    renderCount++;
    return (
      <IsNullValueInput 
        value={value} 
        onChange={onChange} 
        disabled={false} 
      />
    );
  };
  
  const { rerender } = render(
    <ThemeWrapper>
      <TestComponent value="Yes" onChange={() => {}} />
    </ThemeWrapper>
  );
  
  const rerenderFn = () => {
    rerender(
      <ThemeWrapper>
        <TestComponent value="No" onChange={() => {}} />
      </ThemeWrapper>
    );
  };
  
  const metrics = measureExecutionTime(rerenderFn, 100);
  return metrics;
};

/**
 * Run all component render benchmarks
 */
const runComponentRenderBenchmarks = async () => {
  console.log('Running Component Render Benchmarks...\n');
  
  const results = {};
  
  try {
    console.log('1. Benchmarking IsNullValueInput render...');
    results.isNullValueInput = await benchmarkIsNullValueInput();
    console.log(`   Average: ${results.isNullValueInput.average.toFixed(2)}ms`);
  } catch (error) {
    console.error('   Error:', error.message);
  }
  
  try {
    console.log('2. Benchmarking QueryBuilder initial render...');
    results.queryBuilderInitial = await benchmarkQueryBuilderInitialRender();
    console.log(`   Average: ${results.queryBuilderInitial.average.toFixed(2)}ms`);
  } catch (error) {
    console.error('   Error:', error.message);
  }
  
  try {
    console.log('3. Benchmarking component re-render...');
    results.rerender = await benchmarkComponentRerender();
    console.log(`   Average: ${results.rerender.average.toFixed(2)}ms`);
  } catch (error) {
    console.error('   Error:', error.message);
  }
  
  return results;
};

module.exports = {
  benchmarkIsNullValueInput,
  benchmarkQueryBuilderInitialRender,
  benchmarkQueryBuilderManyConditions,
  benchmarkComponentRerender,
  runComponentRenderBenchmarks
};

