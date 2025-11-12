/**
 * Simplified Performance Benchmark Test Runner
 * 
 * Runs performance benchmarks that don't require React component rendering
 */

const path = require('path');
const PerformanceTracker = require('./performanceTracker');

// Performance thresholds (in milliseconds)
const THRESHOLDS = {
  sqlGeneration: {
    small: { average: 1, max: 15 }, // Allow higher max for initial warmup
    medium: { average: 5, max: 15 },
    large: { average: 10, max: 30 }
  },
  largeDataset: {
    maxConditions: { average: 15, max: 30 },
    largeArrayOps: { average: 20, max: 50 },
    sequential: { average: 12, max: 25 }
  },
  integration: {
    workflow: { average: 20, max: 50 },
    rapidChanges: { average: 15, max: 30 },
    groupOps: { average: 10, max: 25 },
    copyPaste: { average: 5, max: 15 },
    filterSearch: { average: 8, max: 20 }
  }
};

// Simple implementations for benchmarking
function measureExecutionTime(fn, iterations = 1) {
  const times = [];
  
  for (let i = 0; i < iterations; i++) {
    const start = performance.now();
    fn();
    const end = performance.now();
    times.push(end - start);
  }
  
  const total = times.reduce((sum, time) => sum + time, 0);
  const average = total / iterations;
  const min = Math.min(...times);
  const max = Math.max(...times);
  
  return { total, average, min, max, iterations, times };
}

// Polyfill performance.now() if not available
if (typeof performance === 'undefined') {
  global.performance = {
    now: () => Date.now()
  };
}

// Helper functions (simplified versions)
function isRowComplete(condition) {
  if (!condition || !condition.object || !condition.column || !condition.operator) {
    return false;
  }
  
  const operator = condition.operator.toLowerCase();
  if (operator === 'is null') {
    return condition.value === 'Yes' || condition.value === 'No';
  }
  
  return condition.value !== '';
}

function generateSql(conditions, groups) {
  const completedConditions = conditions.filter(isRowComplete);
  if (completedConditions.length === 0) return '';
  
  const parens = {};
  groups.forEach(group => {
    if (!parens[group.start]) parens[group.start] = '';
    if (!parens[group.end]) parens[group.end] = '';
    parens[group.start] = '(' + parens[group.start];
    parens[group.end] = parens[group.end] + ')';
  });
  
  let query = '';
  completedConditions.forEach((cond, index) => {
    if (index > 0) {
      query += ` ${completedConditions[index - 1].grouping} `;
    }
    query += (parens[index] || '').replace(/\)/g, '');
    
    if (cond.operator.toLowerCase() === 'is null') {
      const nullOperator = cond.value === 'Yes' ? 'Is Null' : 'Is Not Null';
      query += `"${cond.object}"."${cond.column}" ${nullOperator}`;
    } else {
      query += `"${cond.object}"."${cond.column}" ${cond.operator} '${cond.value}'`;
    }
    
    query += (parens[index] || '').replace(/\(/g, '');
  });
  
  return query;
}

// Generate test data
function generateTestConditions(count, complexity = 'simple') {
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
}

function generateTestGroups(conditionCount, groupCount) {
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
}

// Benchmark functions
function benchmarkSqlGenerationSmall() {
  const conditions = generateTestConditions(10);
  const groups = [];
  
  const generateFn = () => {
    generateSql(conditions, groups);
  };
  
  return measureExecutionTime(generateFn, 1000);
}

function benchmarkSqlGenerationMedium() {
  const conditions = generateTestConditions(50);
  const groups = generateTestGroups(50, 5);
  
  const generateFn = () => {
    generateSql(conditions, groups);
  };
  
  return measureExecutionTime(generateFn, 500);
}

function benchmarkSqlGenerationLarge() {
  const conditions = generateTestConditions(100);
  const groups = generateTestGroups(100, 10);
  
  const generateFn = () => {
    generateSql(conditions, groups);
  };
  
  return measureExecutionTime(generateFn, 100);
}

function benchmarkMaxConditions() {
  const MAX_CONDITIONS = 100;
  const conditions = generateTestConditions(MAX_CONDITIONS);
  const groups = generateTestGroups(MAX_CONDITIONS, 10);
  
  const processFn = () => {
    const completeConditions = conditions.filter(isRowComplete);
    generateSql(completeConditions, groups);
    const selectedConditions = conditions.filter(c => c.isSelected);
    const incompleteConditions = conditions.filter(c => !isRowComplete(c));
  };
  
  return measureExecutionTime(processFn, 100);
}

function benchmarkLargeArrayOperations(size = 1000) {
  const conditions = generateTestConditions(size);
  
  const operationsFn = () => {
    const complete = conditions.filter(isRowComplete);
    const selected = conditions.filter(c => c.isSelected);
    const incomplete = conditions.filter(c => !isRowComplete(c));
    const ids = conditions.map(c => c.id || '');
    const grouped = conditions.filter(c => c.grouping === 'AND');
    const firstSelected = conditions.find(c => c.isSelected);
  };
  
  return measureExecutionTime(operationsFn, 50);
}

function benchmarkSequentialOperations(size = 200) {
  const conditions = generateTestConditions(size);
  const groups = generateTestGroups(size, 15);
  
  const sequentialFn = () => {
    const completeConditions = conditions.filter(isRowComplete);
    const sql = generateSql(completeConditions, groups);
    const selectedIds = conditions
      .filter(c => c.isSelected)
      .map(c => c.id || '');
    const groupedByObject = completeConditions.reduce((acc, cond) => {
      if (!acc[cond.object]) acc[cond.object] = [];
      acc[cond.object].push(cond);
      return acc;
    }, {});
    const operatorCounts = completeConditions.reduce((acc, cond) => {
      acc[cond.operator] = (acc[cond.operator] || 0) + 1;
      return acc;
    }, {});
  };
  
  return measureExecutionTime(sequentialFn, 50);
}

function benchmarkUserWorkflow(conditionCount = 20) {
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
  
  const workflowFn = () => {
    // Generate SQL multiple times
    for (let i = 0; i < 10; i++) {
      const completeConditions = conditions.filter(isRowComplete);
      generateSql(completeConditions, groups);
    }
    
    // Copy selected conditions
    const copiedConditions = conditions
      .filter(c => c.isSelected && isRowComplete(c))
      .map(({ id, isSelected, ...rest }) => rest);
    
    // Modify a condition
    if (conditions.length > 0) {
      conditions[0].value = 'modified-value';
      generateSql(conditions.filter(isRowComplete), groups);
    }
  };
  
  return measureExecutionTime(workflowFn, 50);
}

function evaluateMetric(testName, metrics, threshold, summary) {
  summary.totalTests++;
  
  const passed = metrics.average <= threshold.average && metrics.max <= threshold.max;
  
  if (passed) {
    summary.passedTests++;
    console.log(`✅ ${testName}: PASSED (avg: ${metrics.average.toFixed(2)}ms, max: ${metrics.max.toFixed(2)}ms)`);
  } else {
    summary.failedTests++;
    console.log(`❌ ${testName}: FAILED`);
    console.log(`   Average: ${metrics.average.toFixed(2)}ms (threshold: ${threshold.average}ms)`);
    console.log(`   Max: ${metrics.max.toFixed(2)}ms (threshold: ${threshold.max}ms)`);
  }
  
  const warningThreshold = threshold.average * 0.8;
  if (metrics.average > warningThreshold && passed) {
    summary.warnings.push(`${testName} is approaching threshold (${metrics.average.toFixed(2)}ms)`);
  }
}

async function runBenchmarks(options = {}) {
  const { track = true, generateReport = true } = options;
  
  console.log('╔══════════════════════════════════════════════════════════════╗');
  console.log('║     Performance Benchmark Testing Suite                    ║');
  console.log('╚══════════════════════════════════════════════════════════════╝\n');
  
  const tracker = track ? new PerformanceTracker() : null;
  const startTime = Date.now();
  const results = {
    sqlGeneration: {},
    largeDataset: {},
    integration: {},
    summary: {
      totalTests: 0,
      passedTests: 0,
      failedTests: 0,
      warnings: []
    }
  };
  
  try {
    // Run SQL generation benchmarks
    console.log('\n═══════════════════════════════════════════════════════════════');
    console.log('SQL Generation Benchmarks');
    console.log('═══════════════════════════════════════════════════════════════\n');
    
    console.log('1. Benchmarking SQL generation (10 conditions)...');
    results.sqlGeneration.small = benchmarkSqlGenerationSmall();
    console.log(`   Average: ${results.sqlGeneration.small.average.toFixed(2)}ms`);
    
    console.log('2. Benchmarking SQL generation (50 conditions)...');
    results.sqlGeneration.medium = benchmarkSqlGenerationMedium();
    console.log(`   Average: ${results.sqlGeneration.medium.average.toFixed(2)}ms`);
    
    console.log('3. Benchmarking SQL generation (100 conditions)...');
    results.sqlGeneration.large = benchmarkSqlGenerationLarge();
    console.log(`   Average: ${results.sqlGeneration.large.average.toFixed(2)}ms`);
    
    // Run large dataset benchmarks
    console.log('\n═══════════════════════════════════════════════════════════════');
    console.log('Large Dataset Benchmarks');
    console.log('═══════════════════════════════════════════════════════════════\n');
    
    console.log('1. Benchmarking MAX_CONDITIONS processing...');
    results.largeDataset.maxConditions = benchmarkMaxConditions();
    console.log(`   Average: ${results.largeDataset.maxConditions.average.toFixed(2)}ms`);
    
    console.log('2. Benchmarking large array operations (1000 items)...');
    results.largeDataset.largeArrayOps = benchmarkLargeArrayOperations(1000);
    console.log(`   Average: ${results.largeDataset.largeArrayOps.average.toFixed(2)}ms`);
    
    console.log('3. Benchmarking sequential operations (200 items)...');
    results.largeDataset.sequential = benchmarkSequentialOperations(200);
    console.log(`   Average: ${results.largeDataset.sequential.average.toFixed(2)}ms`);
    
    // Run integration benchmarks
    console.log('\n═══════════════════════════════════════════════════════════════');
    console.log('Integration Benchmarks');
    console.log('═══════════════════════════════════════════════════════════════\n');
    
    console.log('1. Benchmarking complete user workflow...');
    results.integration.workflow = benchmarkUserWorkflow(20);
    console.log(`   Average: ${results.integration.workflow.average.toFixed(2)}ms`);
    
  } catch (error) {
    console.error('\n❌ Error running benchmarks:', error);
    console.error(error.stack);
    process.exit(1);
  }
  
  // Evaluate results against thresholds
  console.log('\n═══════════════════════════════════════════════════════════════');
  console.log('Performance Evaluation');
  console.log('═══════════════════════════════════════════════════════════════\n');
  
  // Evaluate SQL generation benchmarks
  if (results.sqlGeneration.small) {
    evaluateMetric('SQL Generation (Small)', results.sqlGeneration.small, THRESHOLDS.sqlGeneration.small, results.summary);
  }
  
  if (results.sqlGeneration.medium) {
    evaluateMetric('SQL Generation (Medium)', results.sqlGeneration.medium, THRESHOLDS.sqlGeneration.medium, results.summary);
  }
  
  if (results.sqlGeneration.large) {
    evaluateMetric('SQL Generation (Large)', results.sqlGeneration.large, THRESHOLDS.sqlGeneration.large, results.summary);
  }
  
  // Evaluate large dataset benchmarks
  if (results.largeDataset.maxConditions) {
    evaluateMetric('MAX_CONDITIONS Processing', results.largeDataset.maxConditions, THRESHOLDS.largeDataset.maxConditions, results.summary);
  }
  
  if (results.largeDataset.largeArrayOps) {
    evaluateMetric('Large Array Operations', results.largeDataset.largeArrayOps, THRESHOLDS.largeDataset.largeArrayOps, results.summary);
  }
  
  if (results.largeDataset.sequential) {
    evaluateMetric('Sequential Operations', results.largeDataset.sequential, THRESHOLDS.largeDataset.sequential, results.summary);
  }
  
  // Evaluate integration benchmarks
  if (results.integration.workflow) {
    evaluateMetric('User Workflow', results.integration.workflow, THRESHOLDS.integration.workflow, results.summary);
  }
  
  // Generate summary
  const endTime = Date.now();
  const totalTime = ((endTime - startTime) / 1000).toFixed(2);
  
  console.log('\n═══════════════════════════════════════════════════════════════');
  console.log('Benchmark Summary');
  console.log('═══════════════════════════════════════════════════════════════\n');
  console.log(`Total Execution Time: ${totalTime}s`);
  console.log(`Total Tests: ${results.summary.totalTests}`);
  console.log(`Passed: ${results.summary.passedTests} ✅`);
  console.log(`Failed: ${results.summary.failedTests} ${results.summary.failedTests > 0 ? '❌' : ''}`);
  
  if (results.summary.warnings.length > 0) {
    console.log('\n⚠️  Warnings:');
    results.summary.warnings.forEach(warning => console.log(`   - ${warning}`));
  }
  
  console.log('\n═══════════════════════════════════════════════════════════════\n');
  
  // Track performance if enabled
  if (tracker) {
    try {
      tracker.recordBenchmark(results, {
        executionTime: totalTime,
        passedTests: results.summary.passedTests,
        failedTests: results.summary.failedTests
      });
      
      if (generateReport) {
        const report = tracker.generateReport();
        const jsonFile = tracker.saveJSONReport(report);
        const htmlFile = tracker.saveHTMLReport(report);
        
        console.log('📊 Performance Report Generated:');
        console.log(`   JSON: ${path.relative(process.cwd(), jsonFile)}`);
        console.log(`   HTML: ${path.relative(process.cwd(), htmlFile)}`);
        
        // Show trends if available
        if (Object.keys(report.trends).length > 0) {
          console.log('\n📈 Performance Trends:');
          Object.entries(report.trends).forEach(([key, trend]) => {
            console.log(`   ${key.replace(/\./g, ' → ')}: ${trend.trend} (${trend.change > 0 ? '+' : ''}${trend.change}%)`);
          });
        }
      }
    } catch (error) {
      console.warn('⚠️  Could not track performance:', error.message);
    }
  }
  
  // Exit with error code if tests failed
  if (results.summary.failedTests > 0) {
    process.exit(1);
  }
}

// Run benchmarks
if (require.main === module) {
  runBenchmarks().catch(error => {
    console.error('Fatal error:', error);
    process.exit(1);
  });
}

module.exports = { 
  runBenchmarks,
  generateSql,
  generateTestConditions,
  generateTestGroups,
  isRowComplete,
  measureExecutionTime
};

