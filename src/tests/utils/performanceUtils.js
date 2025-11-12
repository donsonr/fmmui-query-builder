/**
 * Performance Benchmark Utilities
 * 
 * Utility functions for measuring and benchmarking component performance
 */

// Polyfill for performance.now() if not available
if (typeof performance === 'undefined') {
  global.performance = {
    now: () => Date.now()
  };
}

/**
 * Measures the execution time of a function
 * @param {Function} fn - Function to measure
 * @param {number} iterations - Number of times to run the function
 * @returns {Object} Performance metrics
 */
export const measureExecutionTime = (fn, iterations = 1) => {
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
  
  return {
    total,
    average,
    min,
    max,
    iterations,
    times
  };
};

/**
 * Measures memory usage before and after a function execution
 * @param {Function} fn - Function to measure
 * @returns {Object} Memory metrics
 */
export const measureMemoryUsage = (fn) => {
  if (typeof performance === 'undefined' || !performance.memory) {
    return {
      before: null,
      after: null,
      delta: null,
      warning: 'Memory API not available in this environment'
    };
  }
  
  // Force garbage collection if available
  if (global.gc) {
    global.gc();
  }
  
  const before = {
    usedJSHeapSize: performance.memory.usedJSHeapSize,
    totalJSHeapSize: performance.memory.totalJSHeapSize,
    jsHeapSizeLimit: performance.memory.jsHeapSizeLimit
  };
  
  fn();
  
  // Force garbage collection if available
  if (global.gc) {
    global.gc();
  }
  
  const after = {
    usedJSHeapSize: performance.memory.usedJSHeapSize,
    totalJSHeapSize: performance.memory.totalJSHeapSize,
    jsHeapSizeLimit: performance.memory.jsHeapSizeLimit
  };
  
  return {
    before,
    after,
    delta: {
      usedJSHeapSize: after.usedJSHeapSize - before.usedJSHeapSize,
      totalJSHeapSize: after.totalJSHeapSize - before.totalJSHeapSize
    }
  };
};

/**
 * Measures render performance of a React component
 * @param {Function} renderFn - Function that renders the component
 * @param {number} iterations - Number of render iterations
 * @returns {Object} Render performance metrics
 */
export const measureRenderPerformance = async (renderFn, iterations = 10) => {
  const renderTimes = [];
  
  for (let i = 0; i < iterations; i++) {
    const start = performance.now();
    const result = await renderFn();
    const end = performance.now();
    renderTimes.push(end - start);
    
    // Cleanup if result has unmount function
    if (result && typeof result.unmount === 'function') {
      result.unmount();
    }
  }
  
  const total = renderTimes.reduce((sum, time) => sum + time, 0);
  const average = total / iterations;
  const min = Math.min(...renderTimes);
  const max = Math.max(...renderTimes);
  
  return {
    total,
    average,
    min,
    max,
    iterations,
    renderTimes
  };
};

/**
 * Benchmark comparison helper
 * @param {Object} metrics - Performance metrics object
 * @param {Object} thresholds - Threshold values for comparison
 * @returns {Object} Comparison results
 */
export const compareWithThresholds = (metrics, thresholds) => {
  const results = {
    passed: true,
    warnings: [],
    errors: []
  };
  
  if (thresholds.average && metrics.average > thresholds.average) {
    results.passed = false;
    results.errors.push(
      `Average time ${metrics.average.toFixed(2)}ms exceeds threshold ${thresholds.average}ms`
    );
  }
  
  if (thresholds.max && metrics.max > thresholds.max) {
    results.passed = false;
    results.errors.push(
      `Max time ${metrics.max.toFixed(2)}ms exceeds threshold ${thresholds.max}ms`
    );
  }
  
  if (thresholds.warningThreshold && metrics.average > thresholds.warningThreshold) {
    results.warnings.push(
      `Average time ${metrics.average.toFixed(2)}ms exceeds warning threshold ${thresholds.warningThreshold}ms`
    );
  }
  
  return results;
};

/**
 * Formats performance metrics for display
 * @param {Object} metrics - Performance metrics
 * @returns {String} Formatted string
 */
export const formatMetrics = (metrics) => {
  return `
    Iterations: ${metrics.iterations}
    Total Time: ${metrics.total.toFixed(2)}ms
    Average Time: ${metrics.average.toFixed(2)}ms
    Min Time: ${metrics.min.toFixed(2)}ms
    Max Time: ${metrics.max.toFixed(2)}ms
  `;
};

/**
 * Creates a performance test reporter
 */
export class PerformanceReporter {
  constructor() {
    this.results = [];
  }
  
  record(testName, metrics, thresholds = null) {
    const result = {
      testName,
      metrics,
      timestamp: new Date().toISOString(),
      passed: true
    };
    
    if (thresholds) {
      const comparison = compareWithThresholds(metrics, thresholds);
      result.passed = comparison.passed;
      result.warnings = comparison.warnings;
      result.errors = comparison.errors;
    }
    
    this.results.push(result);
    return result;
  }
  
  getSummary() {
    const total = this.results.length;
    const passed = this.results.filter(r => r.passed).length;
    const failed = total - passed;
    
    return {
      total,
      passed,
      failed,
      results: this.results
    };
  }
  
  printReport() {
    console.log('\n=== Performance Benchmark Report ===\n');
    
    this.results.forEach(result => {
      console.log(`\nTest: ${result.testName}`);
      console.log(formatMetrics(result.metrics));
      
      if (result.passed) {
        console.log('✅ PASSED');
      } else {
        console.log('❌ FAILED');
        result.errors.forEach(error => console.log(`  Error: ${error}`));
      }
      
      if (result.warnings && result.warnings.length > 0) {
        result.warnings.forEach(warning => console.log(`  Warning: ${warning}`));
      }
    });
    
    const summary = this.getSummary();
    console.log('\n=== Summary ===');
    console.log(`Total Tests: ${summary.total}`);
    console.log(`Passed: ${summary.passed}`);
    console.log(`Failed: ${summary.failed}`);
  }
}

module.exports = {
  measureExecutionTime,
  measureMemoryUsage,
  measureRenderPerformance,
  compareWithThresholds,
  formatMetrics,
  PerformanceReporter
};

