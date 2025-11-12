/**
 * Extended Performance Benchmarks
 * 
 * Additional benchmark scenarios for comprehensive performance testing
 */

const { runBenchmarks } = require('./runBenchmarksSimple');
const PerformanceTracker = require('./performanceTracker');

const { generateSql, generateTestConditions, measureExecutionTime } = require('./runBenchmarksSimple');

// Polyfill performance.now() if not available
if (typeof performance === 'undefined') {
  global.performance = {
    now: () => Date.now()
  };
}

// Additional benchmark scenarios
function benchmarkComplexNestedGroups() {
  const conditions = generateTestConditions(50);
  // Create deeply nested groups
  const groups = [
    { id: 'g1', start: 0, end: 10 },
    { id: 'g2', start: 5, end: 15 },
    { id: 'g3', start: 10, end: 20 },
    { id: 'g4', start: 15, end: 25 },
    { id: 'g5', start: 20, end: 30 }
  ];
  
  const fn = () => {
    generateSql(conditions, groups);
  };
  
  return measureExecutionTime(fn, 200);
}

function benchmarkStringOperations(size = 500) {
  const conditions = Array.from({ length: size }, (_, i) => ({
    object: `Object${i % 10}`,
    column: `Column${i % 20}`,
    operator: '=',
    value: `Value${i}`,
    grouping: 'AND'
  }));
  
  const fn = () => {
    // String concatenation operations
    let result = '';
    conditions.forEach(c => {
      result += `${c.object}.${c.column} ${c.operator} '${c.value}'`;
    });
    
    // String searching
    const matches = conditions.filter(c => c.object.includes('Object5'));
    const contains = conditions.filter(c => c.value.includes('Value'));
    
    // String manipulation
    const transformed = conditions.map(c => ({
      ...c,
      key: `${c.object}_${c.column}`.toUpperCase()
    }));
  };
  
  return measureExecutionTime(fn, 50);
}

function benchmarkObjectOperations(size = 300) {
  const conditions = Array.from({ length: size }, (_, i) => ({
    id: `id-${i}`,
    object: `Object${i % 10}`,
    column: `Column${i % 20}`,
    operator: '=',
    value: `value-${i}`,
    grouping: i % 2 === 0 ? 'AND' : 'OR',
    metadata: {
      created: Date.now(),
      modified: Date.now(),
      tags: [`tag${i % 5}`, `tag${i % 3}`]
    }
  }));
  
  const fn = () => {
    // Object cloning
    const cloned = conditions.map(c => ({ ...c }));
    
    // Object merging
    const merged = conditions.reduce((acc, c) => {
      if (!acc[c.object]) acc[c.object] = [];
      acc[c.object].push(c);
      return acc;
    }, {});
    
    // Object filtering by nested properties
    const filtered = conditions.filter(c => c.metadata.tags.includes('tag1'));
    
    // Object transformation
    const transformed = conditions.map(({ id, metadata, ...rest }) => rest);
  };
  
  return measureExecutionTime(fn, 50);
}

function benchmarkMemoryIntensiveOperations(size = 200) {
  const conditions = Array.from({ length: size }, (_, i) => ({
    id: `id-${i}`,
    object: `Object${i}`,
    column: `Column${i}`,
    operator: '=',
    value: `Value${i}`.repeat(100), // Large strings
    grouping: 'AND',
    metadata: {
      data: Array.from({ length: 50 }, (_, j) => `item-${j}`)
    }
  }));
  
  const fn = () => {
    // Create copies
    const copies = conditions.map(c => JSON.parse(JSON.stringify(c)));
    
    // Deep filtering
    const filtered = copies.filter(c => c.metadata.data.length > 0);
    
    // Transform with nested operations
    const transformed = copies.map(c => ({
      ...c,
      metadata: {
        ...c.metadata,
        data: c.metadata.data.map(d => d.toUpperCase())
      }
    }));
    
    // Cleanup
    copies.length = 0;
  };
  
  return measureExecutionTime(fn, 20);
}


async function runExtendedBenchmarks() {
  console.log('╔══════════════════════════════════════════════════════════════╗');
  console.log('║     Extended Performance Benchmarks                         ║');
  console.log('╚══════════════════════════════════════════════════════════════╝\n');
  
  const results = {
    extended: {},
    summary: {
      totalTests: 0,
      passedTests: 0,
      failedTests: 0
    }
  };
  
  try {
    console.log('1. Benchmarking complex nested groups...');
    results.extended.nestedGroups = benchmarkComplexNestedGroups();
    console.log(`   Average: ${results.extended.nestedGroups.average.toFixed(2)}ms`);
    
    console.log('2. Benchmarking string operations (500 items)...');
    results.extended.stringOps = benchmarkStringOperations(500);
    console.log(`   Average: ${results.extended.stringOps.average.toFixed(2)}ms`);
    
    console.log('3. Benchmarking object operations (300 items)...');
    results.extended.objectOps = benchmarkObjectOperations(300);
    console.log(`   Average: ${results.extended.objectOps.average.toFixed(2)}ms`);
    
    console.log('4. Benchmarking memory-intensive operations (200 items)...');
    results.extended.memoryOps = benchmarkMemoryIntensiveOperations(200);
    console.log(`   Average: ${results.extended.memoryOps.average.toFixed(2)}ms`);
    
  } catch (error) {
    console.error('Error running extended benchmarks:', error);
  }
  
  console.log('\n═══════════════════════════════════════════════════════════════');
  console.log('Extended Benchmarks Summary');
  console.log('═══════════════════════════════════════════════════════════════\n');
  
  Object.entries(results.extended).forEach(([name, metrics]) => {
    console.log(`${name}: ${metrics.average.toFixed(2)}ms (min: ${metrics.min.toFixed(2)}ms, max: ${metrics.max.toFixed(2)}ms)`);
  });
  
  return results;
}

// Run both standard and extended benchmarks
async function runAllBenchmarks() {
  console.log('Running standard benchmarks...\n');
  await runBenchmarks({ track: true, generateReport: true });
  
  console.log('\n\n');
  await runExtendedBenchmarks();
}

if (require.main === module) {
  runAllBenchmarks().catch(error => {
    console.error('Fatal error:', error);
    process.exit(1);
  });
}

module.exports = { runExtendedBenchmarks, runAllBenchmarks };

