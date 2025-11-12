/**
 * Large Dataset Performance Benchmarks
 * 
 * Tests performance with large datasets and edge cases
 */

const { measureExecutionTime, measureMemoryUsage } = require('../utils/performanceUtils');
const { generateSql } = require('../../lib/utils/sqlGenerator');
const { isRowComplete } = require('../../lib/utils/sqlHelpers');

/**
 * Generate a large dataset of conditions
 */
const generateLargeDataset = (size) => {
  const conditions = [];
  const objects = ['Tickets', 'Users', 'Products', 'Orders', 'Customers', 'Employees'];
  const columns = ['Status', 'Email', 'Price', 'Total', 'Name', 'Date', 'Id', 'Phone'];
  const operators = ['=', '!=', '>', '<', '>=', '<=', 'contains', 'in', 'not in'];
  
  for (let i = 0; i < size; i++) {
    conditions.push({
      id: `condition-${i}`,
      object: objects[i % objects.length],
      column: columns[i % columns.length],
      operator: operators[i % operators.length],
      value: i % 5 === 0 ? ['val1', 'val2', 'val3'] : `value-${i}`,
      grouping: i % 2 === 0 ? 'AND' : 'OR',
      isSelected: i % 10 === 0
    });
  }
  
  return conditions;
};

/**
 * Generate large groups array
 */
const generateLargeGroups = (conditionCount, groupCount) => {
  const groups = [];
  const groupSize = Math.floor(conditionCount / groupCount);
  
  for (let i = 0; i < groupCount; i++) {
    groups.push({
      id: `group-${i}`,
      start: i * groupSize,
      end: Math.min((i + 1) * groupSize - 1, conditionCount - 1)
    });
  }
  
  return groups;
};

/**
 * Benchmark: Processing MAX_CONDITIONS conditions
 */
const benchmarkMaxConditions = () => {
  const MAX_CONDITIONS = 100;
  const conditions = generateLargeDataset(MAX_CONDITIONS);
  const groups = generateLargeGroups(MAX_CONDITIONS, 10);
  
  const processFn = () => {
    // Filter complete rows
    const completeConditions = conditions.filter(isRowComplete);
    
    // Generate SQL
    generateSql(completeConditions, groups);
    
    // Simulate other operations
    const selectedConditions = conditions.filter(c => c.isSelected);
    const incompleteConditions = conditions.filter(c => !isRowComplete(c));
  };
  
  return measureExecutionTime(processFn, 100);
};

/**
 * Benchmark: Filtering and processing large condition arrays
 */
const benchmarkLargeArrayOperations = (size = 1000) => {
  const conditions = generateLargeDataset(size);
  
  const operationsFn = () => {
    // Multiple filter operations
    const complete = conditions.filter(isRowComplete);
    const selected = conditions.filter(c => c.isSelected);
    const incomplete = conditions.filter(c => !isRowComplete(c));
    
    // Map operations
    const ids = conditions.map(c => c.id);
    const grouped = conditions.filter(c => c.grouping === 'AND');
    
    // Find operations
    const firstSelected = conditions.find(c => c.isSelected);
    const lastComplete = [...conditions].reverse().find(isRowComplete);
  };
  
  return measureExecutionTime(operationsFn, 50);
};

/**
 * Benchmark: Memory usage with large datasets
 */
const benchmarkMemoryUsage = (size = 500) => {
  const memoryFn = () => {
    const conditions = generateLargeDataset(size);
    const groups = generateLargeGroups(size, 20);
    
    // Process the data
    const completeConditions = conditions.filter(isRowComplete);
    const sql = generateSql(completeConditions, groups);
    
    // Hold references to simulate real usage
    return { conditions, groups, sql, completeConditions };
  };
  
  return measureMemoryUsage(memoryFn);
};

/**
 * Benchmark: Sequential operations on large dataset
 */
const benchmarkSequentialOperations = (size = 200) => {
  const conditions = generateLargeDataset(size);
  const groups = generateLargeGroups(size, 15);
  
  const sequentialFn = () => {
    // Step 1: Filter complete conditions
    const completeConditions = conditions.filter(isRowComplete);
    
    // Step 2: Generate SQL
    const sql = generateSql(completeConditions, groups);
    
    // Step 3: Find selected conditions
    const selectedIds = conditions
      .filter(c => c.isSelected)
      .map(c => c.id);
    
    // Step 4: Group by object
    const groupedByObject = completeConditions.reduce((acc, cond) => {
      if (!acc[cond.object]) acc[cond.object] = [];
      acc[cond.object].push(cond);
      return acc;
    }, {});
    
    // Step 5: Count by operator
    const operatorCounts = completeConditions.reduce((acc, cond) => {
      acc[cond.operator] = (acc[cond.operator] || 0) + 1;
      return acc;
    }, {});
  };
  
  return measureExecutionTime(sequentialFn, 50);
};

/**
 * Benchmark: Performance degradation with increasing dataset size
 */
const benchmarkScalingAnalysis = () => {
  const sizes = [50, 100, 200, 500, 1000];
  const results = {};
  
  sizes.forEach(size => {
    const conditions = generateLargeDataset(size);
    const groups = generateLargeGroups(size, Math.floor(size / 10));
    
    const processFn = () => {
      const completeConditions = conditions.filter(isRowComplete);
      generateSql(completeConditions, groups);
    };
    
    results[size] = measureExecutionTime(processFn, 20);
  });
  
  return results;
};

/**
 * Run all large dataset benchmarks
 */
const runLargeDatasetBenchmarks = () => {
  console.log('Running Large Dataset Benchmarks...\n');
  
  const results = {};
  
  try {
    console.log('1. Benchmarking MAX_CONDITIONS processing...');
    results.maxConditions = benchmarkMaxConditions();
    console.log(`   Average: ${results.maxConditions.average.toFixed(2)}ms`);
  } catch (error) {
    console.error('   Error:', error.message);
  }
  
  try {
    console.log('2. Benchmarking large array operations (1000 items)...');
    results.largeArrayOps = benchmarkLargeArrayOperations(1000);
    console.log(`   Average: ${results.largeArrayOps.average.toFixed(2)}ms`);
  } catch (error) {
    console.error('   Error:', error.message);
  }
  
  try {
    console.log('3. Benchmarking sequential operations (200 items)...');
    results.sequential = benchmarkSequentialOperations(200);
    console.log(`   Average: ${results.sequential.average.toFixed(2)}ms`);
  } catch (error) {
    console.error('   Error:', error.message);
  }
  
  try {
    console.log('4. Benchmarking memory usage (500 items)...');
    results.memory = benchmarkMemoryUsage(500);
    if (results.memory.warning) {
      console.log(`   Warning: ${results.memory.warning}`);
    } else {
      console.log(`   Memory Delta: ${(results.memory.delta.usedJSHeapSize / 1024 / 1024).toFixed(2)}MB`);
    }
  } catch (error) {
    console.error('   Error:', error.message);
  }
  
  try {
    console.log('5. Benchmarking scaling analysis...');
    results.scaling = benchmarkScalingAnalysis();
    Object.keys(results.scaling).forEach(size => {
      console.log(`   ${size} items: ${results.scaling[size].average.toFixed(2)}ms`);
    });
  } catch (error) {
    console.error('   Error:', error.message);
  }
  
  return results;
};

module.exports = {
  benchmarkMaxConditions,
  benchmarkLargeArrayOperations,
  benchmarkMemoryUsage,
  benchmarkSequentialOperations,
  benchmarkScalingAnalysis,
  runLargeDatasetBenchmarks
};

