# Performance Benchmark Testing

This document describes the performance benchmark testing suite for the Query Builder application.

## Overview

The performance benchmark suite tests various aspects of the application's performance, including:
- Component rendering performance
- SQL generation performance
- Large dataset handling
- Integration workflows

## Running Benchmarks

### Run All Benchmarks

```bash
npm run test:benchmark
```

### Run Individual Benchmark Suites

The benchmarks are organized into separate modules that can be run individually:

```javascript
// Component render benchmarks
const componentBenchmarks = require('./src/tests/benchmarks/componentRender.benchmark.js');
await componentBenchmarks.runComponentRenderBenchmarks();

// SQL generation benchmarks
const sqlBenchmarks = require('./src/tests/benchmarks/sqlGeneration.benchmark.js');
sqlBenchmarks.runSqlGenerationBenchmarks();

// Large dataset benchmarks
const datasetBenchmarks = require('./src/tests/benchmarks/largeDataset.benchmark.js');
datasetBenchmarks.runLargeDatasetBenchmarks();

// Integration benchmarks
const integrationBenchmarks = require('./src/tests/benchmarks/integration.benchmark.js');
integrationBenchmarks.runIntegrationBenchmarks();
```

## Benchmark Suites

### 1. Component Render Benchmarks

Tests the rendering performance of React components:

- **IsNullValueInput**: Measures render time for the IsNullValueInput component (100 iterations)
- **QueryBuilder Initial Render**: Measures initial render time for the full QueryBuilder component (10 iterations)
- **Component Re-render**: Measures re-render performance when props change (100 iterations)

**Thresholds:**
- IsNullValueInput: Average < 5ms, Max < 10ms
- QueryBuilder Initial: Average < 100ms, Max < 200ms
- Re-render: Average < 2ms, Max < 5ms

### 2. SQL Generation Benchmarks

Tests the performance of SQL generation with various condition counts:

- **Small (10 conditions)**: Baseline performance (1000 iterations)
- **Medium (50 conditions)**: Moderate complexity (500 iterations)
- **Large (100 conditions)**: Maximum conditions (100 iterations)
- **Complex Conditions**: Complex value types (200 iterations)
- **Nested Groups**: Multiple overlapping groups (500 iterations)
- **Scaling Analysis**: Performance across different sizes (10, 25, 50, 75, 100 conditions)

**Thresholds:**
- Small: Average < 1ms, Max < 5ms
- Medium: Average < 5ms, Max < 15ms
- Large: Average < 10ms, Max < 30ms
- Complex: Average < 8ms, Max < 20ms
- Nested: Average < 6ms, Max < 15ms

### 3. Large Dataset Benchmarks

Tests performance with large datasets and edge cases:

- **MAX_CONDITIONS Processing**: Processing the maximum allowed conditions (100 items, 100 iterations)
- **Large Array Operations**: Filtering, mapping, and finding operations on 1000 items (50 iterations)
- **Sequential Operations**: Multiple sequential operations on 200 items (50 iterations)
- **Memory Usage**: Memory consumption with 500 items
- **Scaling Analysis**: Performance degradation analysis (50, 100, 200, 500, 1000 items)

**Thresholds:**
- MAX_CONDITIONS: Average < 15ms, Max < 30ms
- Large Array Ops: Average < 20ms, Max < 50ms
- Sequential: Average < 12ms, Max < 25ms

### 4. Integration Benchmarks

Tests the performance of integrated workflows and user interactions:

- **User Workflow**: Complete workflow simulation (20 conditions, 50 iterations)
- **Rapid Changes**: Rapid condition modifications (30 conditions, 20 iterations)
- **Group Operations**: Creating, modifying, and removing groups (50 conditions, 30 iterations)
- **Copy/Paste**: Copy and paste operations (20 conditions, 50 iterations)
- **Filter/Search**: Filtering and searching operations (100 conditions, 100 iterations)

**Thresholds:**
- Workflow: Average < 20ms, Max < 50ms
- Rapid Changes: Average < 15ms, Max < 30ms
- Group Ops: Average < 10ms, Max < 25ms
- Copy/Paste: Average < 5ms, Max < 15ms
- Filter/Search: Average < 8ms, Max < 20ms

## Performance Utilities

The benchmark suite includes utility functions in `src/tests/utils/performanceUtils.js`:

- `measureExecutionTime(fn, iterations)`: Measures function execution time
- `measureMemoryUsage(fn)`: Measures memory usage before and after execution
- `measureRenderPerformance(renderFn, iterations)`: Measures React component render performance
- `compareWithThresholds(metrics, thresholds)`: Compares metrics against thresholds
- `PerformanceReporter`: Class for collecting and reporting benchmark results

## Interpreting Results

### Metrics

Each benchmark returns the following metrics:
- **total**: Total execution time across all iterations
- **average**: Average execution time per iteration
- **min**: Minimum execution time
- **max**: Maximum execution time
- **iterations**: Number of iterations performed
- **times**: Array of individual execution times

### Pass/Fail Criteria

Benchmarks pass if:
- Average time ≤ threshold average
- Max time ≤ threshold max

Benchmarks fail if either condition is not met.

### Warnings

A warning is generated if:
- Average time > 80% of threshold (but still passes)
- This indicates performance is approaching the limit

## Continuous Integration

The benchmarks can be integrated into CI/CD pipelines:

```yaml
# Example GitHub Actions workflow
- name: Run Performance Benchmarks
  run: npm run test:benchmark
```

## Best Practices

1. **Run benchmarks regularly**: Include performance benchmarks in your regular testing routine
2. **Monitor trends**: Track performance over time to detect regressions
3. **Use consistent environment**: Run benchmarks on similar hardware for comparable results
4. **Review thresholds**: Adjust thresholds based on actual performance requirements
5. **Investigate failures**: Performance failures indicate potential bottlenecks

## Troubleshooting

### Benchmarks failing unexpectedly

- Check if system resources are constrained
- Ensure consistent test environment
- Review recent code changes that might affect performance

### Memory benchmarks not working

- Memory API may not be available in all environments
- Use Node.js with `--expose-gc` flag for garbage collection
- Check browser compatibility for `performance.memory`

### Slow benchmark execution

- Reduce iteration counts for development
- Run individual benchmark suites instead of all
- Check for background processes affecting performance

## Future Enhancements

Potential improvements to the benchmark suite:

1. **Visual performance reports**: Generate HTML reports with charts
2. **Historical tracking**: Store and compare results over time
3. **Automated regression detection**: Alert on performance degradation
4. **Component-level profiling**: Use React Profiler API for detailed analysis
5. **Bundle size analysis**: Track bundle size impact on performance

