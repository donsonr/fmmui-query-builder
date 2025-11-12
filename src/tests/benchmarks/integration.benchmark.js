/**
 * Integration Performance Benchmarks
 * 
 * Tests the performance of integrated workflows and user interactions
 */

const { measureExecutionTime } = require('../utils/performanceUtils');
const { generateSql } = require('../../lib/utils/sqlGenerator');
const { isRowComplete } = require('../../lib/utils/sqlHelpers');

/**
 * Simulate a complete user workflow
 */
const simulateUserWorkflow = (conditionCount = 20) => {
  const conditions = [];
  const groups = [];
  
  // Step 1: User adds conditions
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
  
  // Step 2: User selects some conditions
  for (let i = 0; i < Math.floor(conditionCount / 3); i++) {
    conditions[i * 3].isSelected = true;
  }
  
  // Step 3: User creates groups
  const selectedIndices = conditions
    .map((c, idx) => c.isSelected ? idx : -1)
    .filter(idx => idx !== -1);
  
  if (selectedIndices.length >= 2) {
    groups.push({
      id: 'group-1',
      start: selectedIndices[0],
      end: selectedIndices[selectedIndices.length - 1]
    });
  }
  
  // Step 4: Generate SQL multiple times (as user makes changes)
  const sqlGenerations = [];
  for (let i = 0; i < 10; i++) {
    const completeConditions = conditions.filter(isRowComplete);
    const sql = generateSql(completeConditions, groups);
    sqlGenerations.push(sql);
  }
  
  // Step 5: User copies selected conditions
  const copiedConditions = conditions
    .filter(c => c.isSelected && isRowComplete(c))
    .map(({ id, isSelected, ...rest }) => rest);
  
  // Step 6: User modifies a condition
  if (conditions.length > 0) {
    conditions[0].value = 'modified-value';
    const updatedSql = generateSql(conditions.filter(isRowComplete), groups);
  }
  
  return { conditions, groups, sqlGenerations, copiedConditions };
};

/**
 * Benchmark: Complete user workflow performance
 */
const benchmarkUserWorkflow = (conditionCount = 20) => {
  const workflowFn = () => {
    simulateUserWorkflow(conditionCount);
  };
  
  return measureExecutionTime(workflowFn, 50);
};

/**
 * Benchmark: Rapid condition changes
 */
const benchmarkRapidChanges = () => {
  const conditions = Array.from({ length: 30 }, (_, i) => ({
    id: `condition-${i}`,
    object: 'Tickets',
    column: 'Status',
    operator: '=',
    value: `value-${i}`,
    grouping: 'AND',
    isSelected: false
  }));
  
  const groups = [];
  
  const rapidChangeFn = () => {
    // Simulate rapid changes
    for (let i = 0; i < 10; i++) {
      // Change operator
      conditions[i % conditions.length].operator = i % 2 === 0 ? '=' : '!=';
      
      // Change value
      conditions[i % conditions.length].value = `new-value-${i}`;
      
      // Generate SQL after each change
      const completeConditions = conditions.filter(isRowComplete);
      generateSql(completeConditions, groups);
    }
  };
  
  return measureExecutionTime(rapidChangeFn, 20);
};

/**
 * Benchmark: Group creation and modification
 */
const benchmarkGroupOperations = () => {
  const conditions = Array.from({ length: 50 }, (_, i) => ({
    id: `condition-${i}`,
    object: 'Tickets',
    column: 'Status',
    operator: '=',
    value: `value-${i}`,
    grouping: 'AND',
    isSelected: false
  }));
  
  const groupOpsFn = () => {
    const groups = [];
    
    // Create multiple groups
    for (let i = 0; i < 5; i++) {
      groups.push({
        id: `group-${i}`,
        start: i * 10,
        end: (i + 1) * 10 - 1
      });
    }
    
    // Generate SQL with groups
    const completeConditions = conditions.filter(isRowComplete);
    generateSql(completeConditions, groups);
    
    // Modify groups
    groups[0].end = 15;
    generateSql(completeConditions, groups);
    
    // Remove a group
    groups.pop();
    generateSql(completeConditions, groups);
    
    // Add overlapping groups
    groups.push({ id: 'group-new', start: 5, end: 25 });
    generateSql(completeConditions, groups);
  };
  
  return measureExecutionTime(groupOpsFn, 30);
};

/**
 * Benchmark: Copy/paste operations
 */
const benchmarkCopyPaste = () => {
  const sourceConditions = Array.from({ length: 20 }, (_, i) => ({
    id: `source-${i}`,
    object: 'Tickets',
    column: 'Status',
    operator: '=',
    value: `value-${i}`,
    grouping: 'AND',
    isSelected: i < 5
  }));
  
  const copyPasteFn = () => {
    // Copy selected conditions
    const copied = sourceConditions
      .filter(c => c.isSelected && isRowComplete(c))
      .map(({ id, isSelected, ...rest }) => ({
        ...rest,
        id: `new-${Date.now()}-${Math.random()}`
      }));
    
    // Paste multiple times
    for (let i = 0; i < 5; i++) {
      const pasted = copied.map(c => ({
        ...c,
        id: `pasted-${i}-${Math.random()}`
      }));
      
      // Validate pasted conditions
      pasted.forEach(c => {
        const isValid = isRowComplete(c);
      });
    }
  };
  
  return measureExecutionTime(copyPasteFn, 50);
};

/**
 * Benchmark: Filter and search operations
 */
const benchmarkFilterSearch = () => {
  const conditions = Array.from({ length: 100 }, (_, i) => ({
    id: `condition-${i}`,
    object: ['Tickets', 'Users', 'Products'][i % 3],
    column: ['Status', 'Email', 'Price'][i % 3],
    operator: ['=', '!=', '>'][i % 3],
    value: `value-${i}`,
    grouping: i % 2 === 0 ? 'AND' : 'OR',
    isSelected: false
  }));
  
  const filterSearchFn = () => {
    // Filter by object
    const ticketsConditions = conditions.filter(c => c.object === 'Tickets');
    
    // Filter by operator
    const equalsConditions = conditions.filter(c => c.operator === '=');
    
    // Filter by grouping
    const andConditions = conditions.filter(c => c.grouping === 'AND');
    
    // Search by column
    const statusConditions = conditions.filter(c => c.column === 'Status');
    
    // Complex filter
    const complexFilter = conditions.filter(
      c => c.object === 'Tickets' && c.grouping === 'AND' && c.operator === '='
    );
    
    // Generate SQL for filtered results
    generateSql(ticketsConditions.filter(isRowComplete), []);
  };
  
  return measureExecutionTime(filterSearchFn, 100);
};

/**
 * Run all integration benchmarks
 */
const runIntegrationBenchmarks = () => {
  console.log('Running Integration Benchmarks...\n');
  
  const results = {};
  
  try {
    console.log('1. Benchmarking complete user workflow...');
    results.workflow = benchmarkUserWorkflow(20);
    console.log(`   Average: ${results.workflow.average.toFixed(2)}ms`);
  } catch (error) {
    console.error('   Error:', error.message);
  }
  
  try {
    console.log('2. Benchmarking rapid condition changes...');
    results.rapidChanges = benchmarkRapidChanges();
    console.log(`   Average: ${results.rapidChanges.average.toFixed(2)}ms`);
  } catch (error) {
    console.error('   Error:', error.message);
  }
  
  try {
    console.log('3. Benchmarking group operations...');
    results.groupOps = benchmarkGroupOperations();
    console.log(`   Average: ${results.groupOps.average.toFixed(2)}ms`);
  } catch (error) {
    console.error('   Error:', error.message);
  }
  
  try {
    console.log('4. Benchmarking copy/paste operations...');
    results.copyPaste = benchmarkCopyPaste();
    console.log(`   Average: ${results.copyPaste.average.toFixed(2)}ms`);
  } catch (error) {
    console.error('   Error:', error.message);
  }
  
  try {
    console.log('5. Benchmarking filter/search operations...');
    results.filterSearch = benchmarkFilterSearch();
    console.log(`   Average: ${results.filterSearch.average.toFixed(2)}ms`);
  } catch (error) {
    console.error('   Error:', error.message);
  }
  
  return results;
};

module.exports = {
  benchmarkUserWorkflow,
  benchmarkRapidChanges,
  benchmarkGroupOperations,
  benchmarkCopyPaste,
  benchmarkFilterSearch,
  runIntegrationBenchmarks
};

