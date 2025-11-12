/**
 * SQL Generation Performance Benchmarks
 * 
 * Tests the performance of SQL generation with various condition counts and complexities
 */

const { generateSql } = require('../../lib/utils/sqlGenerator');
const { measureExecutionTime } = require('../utils/performanceUtils');

/**
 * Generate test conditions
 */
const generateTestConditions = (count, complexity = 'simple') => {
  const conditions = [];
  const operators = ['=', '!=', '>', '<', '>=', '<=', 'contains', 'in'];
  const objects = ['Tickets', 'Users', 'Products', 'Orders'];
  const columns = ['Status', 'Email', 'Price', 'Total', 'Name', 'Date'];
  
  for (let i = 0; i < count; i++) {
    const condition = {
      object: objects[i % objects.length],
      column: columns[i % columns.length],
      operator: operators[i % operators.length],
      value: complexity === 'complex' 
        ? (i % 3 === 0 ? ['value1', 'value2', 'value3'] : `value-${i}`)
        : `value-${i}`,
      grouping: i % 2 === 0 ? 'AND' : 'OR'
    };
    conditions.push(condition);
  }
  
  return conditions;
};

/**
 * Generate test groups
 */
const generateTestGroups = (conditionCount, groupCount) => {
  const groups = [];
  const groupSize = Math.floor(conditionCount / groupCount);
  
  for (let i = 0; i < groupCount; i++) {
    groups.push({
      id: `group-${i}`,
      start: i * groupSize,
      end: Math.min((i + 1) * groupSize, conditionCount - 1)
    });
  }
  
  return groups;
};

/**
 * Benchmark: SQL generation with small condition set
 */
const benchmarkSqlGenerationSmall = () => {
  const conditions = generateTestConditions(10);
  const groups = [];
  
  const generateFn = () => {
    generateSql(conditions, groups);
  };
  
  return measureExecutionTime(generateFn, 1000);
};

/**
 * Benchmark: SQL generation with medium condition set
 */
const benchmarkSqlGenerationMedium = () => {
  const conditions = generateTestConditions(50);
  const groups = generateTestGroups(50, 5);
  
  const generateFn = () => {
    generateSql(conditions, groups);
  };
  
  return measureExecutionTime(generateFn, 500);
};

/**
 * Benchmark: SQL generation with large condition set
 */
const benchmarkSqlGenerationLarge = () => {
  const conditions = generateTestConditions(100);
  const groups = generateTestGroups(100, 10);
  
  const generateFn = () => {
    generateSql(conditions, groups);
  };
  
  return measureExecutionTime(generateFn, 100);
};

/**
 * Benchmark: SQL generation with complex conditions
 */
const benchmarkSqlGenerationComplex = () => {
  const conditions = generateTestConditions(50, 'complex');
  const groups = generateTestGroups(50, 8);
  
  const generateFn = () => {
    generateSql(conditions, groups);
  };
  
  return measureExecutionTime(generateFn, 200);
};

/**
 * Benchmark: SQL generation with nested groups
 */
const benchmarkSqlGenerationNestedGroups = () => {
  const conditions = generateTestConditions(30);
  // Create nested groups
  const groups = [
    { id: 'group-1', start: 0, end: 10 },
    { id: 'group-2', start: 5, end: 15 },
    { id: 'group-3', start: 10, end: 20 },
    { id: 'group-4', start: 15, end: 25 }
  ];
  
  const generateFn = () => {
    generateSql(conditions, groups);
  };
  
  return measureExecutionTime(generateFn, 500);
};

/**
 * Benchmark: SQL generation performance scaling
 */
const benchmarkSqlGenerationScaling = () => {
  const results = {};
  const sizes = [10, 25, 50, 75, 100];
  
  sizes.forEach(size => {
    const conditions = generateTestConditions(size);
    const groups = generateTestGroups(size, Math.floor(size / 10));
    
    const generateFn = () => {
      generateSql(conditions, groups);
    };
    
    results[size] = measureExecutionTime(generateFn, 100);
  });
  
  return results;
};

/**
 * Run all SQL generation benchmarks
 */
const runSqlGenerationBenchmarks = () => {
  console.log('Running SQL Generation Benchmarks...\n');
  
  const results = {};
  
  try {
    console.log('1. Benchmarking SQL generation (10 conditions)...');
    results.small = benchmarkSqlGenerationSmall();
    console.log(`   Average: ${results.small.average.toFixed(2)}ms`);
  } catch (error) {
    console.error('   Error:', error.message);
  }
  
  try {
    console.log('2. Benchmarking SQL generation (50 conditions)...');
    results.medium = benchmarkSqlGenerationMedium();
    console.log(`   Average: ${results.medium.average.toFixed(2)}ms`);
  } catch (error) {
    console.error('   Error:', error.message);
  }
  
  try {
    console.log('3. Benchmarking SQL generation (100 conditions)...');
    results.large = benchmarkSqlGenerationLarge();
    console.log(`   Average: ${results.large.average.toFixed(2)}ms`);
  } catch (error) {
    console.error('   Error:', error.message);
  }
  
  try {
    console.log('4. Benchmarking SQL generation (complex conditions)...');
    results.complex = benchmarkSqlGenerationComplex();
    console.log(`   Average: ${results.complex.average.toFixed(2)}ms`);
  } catch (error) {
    console.error('   Error:', error.message);
  }
  
  try {
    console.log('5. Benchmarking SQL generation (nested groups)...');
    results.nested = benchmarkSqlGenerationNestedGroups();
    console.log(`   Average: ${results.nested.average.toFixed(2)}ms`);
  } catch (error) {
    console.error('   Error:', error.message);
  }
  
  try {
    console.log('6. Benchmarking SQL generation scaling...');
    results.scaling = benchmarkSqlGenerationScaling();
    Object.keys(results.scaling).forEach(size => {
      console.log(`   ${size} conditions: ${results.scaling[size].average.toFixed(2)}ms`);
    });
  } catch (error) {
    console.error('   Error:', error.message);
  }
  
  return results;
};

module.exports = {
  benchmarkSqlGenerationSmall,
  benchmarkSqlGenerationMedium,
  benchmarkSqlGenerationLarge,
  benchmarkSqlGenerationComplex,
  benchmarkSqlGenerationNestedGroups,
  benchmarkSqlGenerationScaling,
  runSqlGenerationBenchmarks
};

