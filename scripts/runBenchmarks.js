/**
 * Performance Benchmark Test Runner
 * 
 * Runs all performance benchmarks and generates a comprehensive report
 */

const path = require('path');

// Performance thresholds (in milliseconds)
const THRESHOLDS = {
  componentRender: {
    isNullValueInput: { average: 5, max: 10 },
    queryBuilderInitial: { average: 100, max: 200 },
    rerender: { average: 2, max: 5 }
  },
  sqlGeneration: {
    small: { average: 1, max: 5 },
    medium: { average: 5, max: 15 },
    large: { average: 10, max: 30 },
    complex: { average: 8, max: 20 },
    nested: { average: 6, max: 15 }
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

async function runBenchmarks() {
  console.log('╔══════════════════════════════════════════════════════════════╗');
  console.log('║     Performance Benchmark Testing Suite                    ║');
  console.log('╚══════════════════════════════════════════════════════════════╝\n');
  
  const startTime = Date.now();
  const results = {
    componentRender: {},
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
    // Import benchmark modules (skip component render benchmarks - require Jest environment)
    let componentBenchmarks = null;
    try {
      componentBenchmarks = require('../src/tests/benchmarks/componentRender.benchmark.js');
    } catch (error) {
      console.log('⚠️  Component render benchmarks require Jest environment - skipping...\n');
      console.log('   To run component benchmarks, use: npm test\n');
    }
    
    const sqlBenchmarks = require('../src/tests/benchmarks/sqlGeneration.benchmark.js');
    const datasetBenchmarks = require('../src/tests/benchmarks/largeDataset.benchmark.js');
    const integrationBenchmarks = require('../src/tests/benchmarks/integration.benchmark.js');
    
    // Run component render benchmarks (if available)
    if (componentBenchmarks) {
      console.log('\n═══════════════════════════════════════════════════════════════');
      console.log('Component Render Benchmarks');
      console.log('═══════════════════════════════════════════════════════════════\n');
      results.componentRender = await componentBenchmarks.runComponentRenderBenchmarks();
    }
    
    // Run SQL generation benchmarks
    console.log('\n═══════════════════════════════════════════════════════════════');
    console.log('SQL Generation Benchmarks');
    console.log('═══════════════════════════════════════════════════════════════\n');
    results.sqlGeneration = sqlBenchmarks.runSqlGenerationBenchmarks();
    
    // Run large dataset benchmarks
    console.log('\n═══════════════════════════════════════════════════════════════');
    console.log('Large Dataset Benchmarks');
    console.log('═══════════════════════════════════════════════════════════════\n');
    results.largeDataset = datasetBenchmarks.runLargeDatasetBenchmarks();
    
    // Run integration benchmarks
    console.log('\n═══════════════════════════════════════════════════════════════');
    console.log('Integration Benchmarks');
    console.log('═══════════════════════════════════════════════════════════════\n');
    results.integration = integrationBenchmarks.runIntegrationBenchmarks();
    
  } catch (error) {
    console.error('\n❌ Error running benchmarks:', error);
    console.error(error.stack);
    process.exit(1);
  }
  
  // Evaluate results against thresholds
  console.log('\n═══════════════════════════════════════════════════════════════');
  console.log('Performance Evaluation');
  console.log('═══════════════════════════════════════════════════════════════\n');
  
  evaluateResults(results, THRESHOLDS);
  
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
  
  // Exit with error code if tests failed
  if (results.summary.failedTests > 0) {
    process.exit(1);
  }
}

function evaluateResults(results, thresholds) {
  // Evaluate component render benchmarks (if available)
  if (results.componentRender) {
    if (results.componentRender.isNullValueInput) {
      const threshold = thresholds.componentRender.isNullValueInput;
      const metrics = results.componentRender.isNullValueInput;
      evaluateMetric('IsNullValueInput Render', metrics, threshold, results.summary);
    }
    
    if (results.componentRender.queryBuilderInitial) {
      const threshold = thresholds.componentRender.queryBuilderInitial;
      const metrics = results.componentRender.queryBuilderInitial;
      evaluateMetric('QueryBuilder Initial Render', metrics, threshold, results.summary);
    }
  }
  
  // Evaluate SQL generation benchmarks
  if (results.sqlGeneration.small) {
    const threshold = thresholds.sqlGeneration.small;
    const metrics = results.sqlGeneration.small;
    evaluateMetric('SQL Generation (Small)', metrics, threshold, results.summary);
  }
  
  if (results.sqlGeneration.medium) {
    const threshold = thresholds.sqlGeneration.medium;
    const metrics = results.sqlGeneration.medium;
    evaluateMetric('SQL Generation (Medium)', metrics, threshold, results.summary);
  }
  
  if (results.sqlGeneration.large) {
    const threshold = thresholds.sqlGeneration.large;
    const metrics = results.sqlGeneration.large;
    evaluateMetric('SQL Generation (Large)', metrics, threshold, results.summary);
  }
  
  // Evaluate large dataset benchmarks
  if (results.largeDataset.maxConditions) {
    const threshold = thresholds.largeDataset.maxConditions;
    const metrics = results.largeDataset.maxConditions;
    evaluateMetric('MAX_CONDITIONS Processing', metrics, threshold, results.summary);
  }
  
  // Evaluate integration benchmarks
  if (results.integration.workflow) {
    const threshold = thresholds.integration.workflow;
    const metrics = results.integration.workflow;
    evaluateMetric('User Workflow', metrics, threshold, results.summary);
  }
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
  
  // Check for warnings (80% of threshold)
  const warningThreshold = threshold.average * 0.8;
  if (metrics.average > warningThreshold && passed) {
    summary.warnings.push(`${testName} is approaching threshold (${metrics.average.toFixed(2)}ms)`);
  }
}

// Run benchmarks
if (require.main === module) {
  runBenchmarks().catch(error => {
    console.error('Fatal error:', error);
    process.exit(1);
  });
}

module.exports = { runBenchmarks };

