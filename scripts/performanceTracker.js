/**
 * Performance Tracking System
 * 
 * Tracks performance benchmarks over time and generates historical reports
 */

const fs = require('fs');
const path = require('path');

const RESULTS_DIR = path.join(__dirname, '..', 'benchmark-results');
const HISTORY_FILE = path.join(RESULTS_DIR, 'history.json');

class PerformanceTracker {
  constructor() {
    this.ensureResultsDirectory();
  }

  ensureResultsDirectory() {
    if (!fs.existsSync(RESULTS_DIR)) {
      fs.mkdirSync(RESULTS_DIR, { recursive: true });
    }
  }

  loadHistory() {
    if (!fs.existsSync(HISTORY_FILE)) {
      return [];
    }
    
    try {
      const data = fs.readFileSync(HISTORY_FILE, 'utf8');
      return JSON.parse(data);
    } catch (error) {
      console.warn('Warning: Could not load history file:', error.message);
      return [];
    }
  }

  saveHistory(history) {
    try {
      fs.writeFileSync(HISTORY_FILE, JSON.stringify(history, null, 2), 'utf8');
    } catch (error) {
      console.error('Error saving history:', error.message);
    }
  }

  recordBenchmark(results, metadata = {}) {
    const history = this.loadHistory();
    
    const entry = {
      timestamp: new Date().toISOString(),
      results: this.extractMetrics(results),
      metadata: {
        nodeVersion: process.version,
        platform: process.platform,
        ...metadata
      }
    };

    history.push(entry);
    
    // Keep only last 100 runs
    if (history.length > 100) {
      history.shift();
    }

    this.saveHistory(history);
    return entry;
  }

  extractMetrics(results) {
    const metrics = {};
    
    if (results.sqlGeneration) {
      metrics.sqlGeneration = {
        small: results.sqlGeneration.small?.average,
        medium: results.sqlGeneration.medium?.average,
        large: results.sqlGeneration.large?.average
      };
    }
    
    if (results.largeDataset) {
      metrics.largeDataset = {
        maxConditions: results.largeDataset.maxConditions?.average,
        largeArrayOps: results.largeDataset.largeArrayOps?.average,
        sequential: results.largeDataset.sequential?.average
      };
    }
    
    if (results.integration) {
      metrics.integration = {
        workflow: results.integration.workflow?.average
      };
    }

    return metrics;
  }

  getTrends() {
    const history = this.loadHistory();
    if (history.length < 2) {
      return null;
    }

    const trends = {};
    const recent = history.slice(-10); // Last 10 runs
    
    // Calculate trends for each metric
    const metrics = ['sqlGeneration.small', 'sqlGeneration.medium', 'sqlGeneration.large',
                     'largeDataset.maxConditions', 'largeDataset.largeArrayOps', 
                     'largeDataset.sequential', 'integration.workflow'];
    
    metrics.forEach(metricPath => {
      const values = recent.map(entry => {
        const keys = metricPath.split('.');
        let value = entry.results;
        for (const key of keys) {
          value = value?.[key];
        }
        return value;
      }).filter(v => v !== undefined);

      if (values.length >= 2) {
        // Use median to reduce impact of outliers
        const sorted = [...values].sort((a, b) => a - b);
        const median = sorted[Math.floor(sorted.length / 2)];
        const firstHalf = values.slice(0, Math.floor(values.length / 2));
        const secondHalf = values.slice(Math.floor(values.length / 2));
        const firstAvg = firstHalf.reduce((a, b) => a + b, 0) / firstHalf.length;
        const secondAvg = secondHalf.reduce((a, b) => a + b, 0) / secondHalf.length;
        const change = ((secondAvg - firstAvg) / firstAvg) * 100;
        
        // More lenient thresholds for stability (10% instead of 5%)
        trends[metricPath] = {
          first: firstAvg,
          last: secondAvg,
          median: median,
          change: change.toFixed(2),
          trend: change > 10 ? '⚠️ degrading' : change < -10 ? '✅ improving' : '➡️ stable'
        };
      }
    });

    return trends;
  }

  generateReport() {
    const history = this.loadHistory();
    const trends = this.getTrends();
    
    if (history.length === 0) {
      return { message: 'No historical data available' };
    }

    const latest = history[history.length - 1];
    const report = {
      summary: {
        totalRuns: history.length,
        latestRun: latest.timestamp,
        platform: latest.metadata.platform,
        nodeVersion: latest.metadata.nodeVersion
      },
      latestMetrics: latest.results,
      trends: trends || {},
      history: history.slice(-20) // Last 20 runs
    };

    return report;
  }

  saveJSONReport(report) {
    const reportFile = path.join(RESULTS_DIR, `report-${Date.now()}.json`);
    fs.writeFileSync(reportFile, JSON.stringify(report, null, 2), 'utf8');
    return reportFile;
  }

  generateHTMLReport(report) {
    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Performance Benchmark Report</title>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
            max-width: 1200px;
            margin: 0 auto;
            padding: 20px;
            background: #f5f5f5;
        }
        .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 30px;
            border-radius: 10px;
            margin-bottom: 20px;
        }
        .summary {
            background: white;
            padding: 20px;
            border-radius: 8px;
            margin-bottom: 20px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        .metrics {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 15px;
            margin-bottom: 20px;
        }
        .metric-card {
            background: white;
            padding: 15px;
            border-radius: 8px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        .metric-card h3 {
            margin: 0 0 10px 0;
            color: #333;
            font-size: 14px;
            text-transform: uppercase;
        }
        .metric-value {
            font-size: 24px;
            font-weight: bold;
            color: #667eea;
        }
        .trends {
            background: white;
            padding: 20px;
            border-radius: 8px;
            margin-bottom: 20px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        .trend-item {
            padding: 10px;
            margin: 5px 0;
            border-left: 4px solid #667eea;
            background: #f9f9f9;
        }
        table {
            width: 100%;
            border-collapse: collapse;
            background: white;
            border-radius: 8px;
            overflow: hidden;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        th, td {
            padding: 12px;
            text-align: left;
            border-bottom: 1px solid #eee;
        }
        th {
            background: #667eea;
            color: white;
        }
        tr:hover {
            background: #f9f9f9;
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>Performance Benchmark Report</h1>
        <p>Generated: ${new Date().toLocaleString()}</p>
    </div>

    <div class="summary">
        <h2>Summary</h2>
        <p><strong>Total Runs:</strong> ${report.summary.totalRuns}</p>
        <p><strong>Latest Run:</strong> ${new Date(report.summary.latestRun).toLocaleString()}</p>
        <p><strong>Platform:</strong> ${report.summary.platform}</p>
        <p><strong>Node Version:</strong> ${report.summary.nodeVersion}</p>
    </div>

    <div class="metrics">
        <div class="metric-card">
            <h3>SQL Generation (Small)</h3>
            <div class="metric-value">${report.latestMetrics.sqlGeneration?.small?.toFixed(2) || 'N/A'}ms</div>
        </div>
        <div class="metric-card">
            <h3>SQL Generation (Medium)</h3>
            <div class="metric-value">${report.latestMetrics.sqlGeneration?.medium?.toFixed(2) || 'N/A'}ms</div>
        </div>
        <div class="metric-card">
            <h3>SQL Generation (Large)</h3>
            <div class="metric-value">${report.latestMetrics.sqlGeneration?.large?.toFixed(2) || 'N/A'}ms</div>
        </div>
        <div class="metric-card">
            <h3>MAX Conditions</h3>
            <div class="metric-value">${report.latestMetrics.largeDataset?.maxConditions?.toFixed(2) || 'N/A'}ms</div>
        </div>
        <div class="metric-card">
            <h3>Array Operations</h3>
            <div class="metric-value">${report.latestMetrics.largeDataset?.largeArrayOps?.toFixed(2) || 'N/A'}ms</div>
        </div>
        <div class="metric-card">
            <h3>Sequential Ops</h3>
            <div class="metric-value">${report.latestMetrics.largeDataset?.sequential?.toFixed(2) || 'N/A'}ms</div>
        </div>
        <div class="metric-card">
            <h3>User Workflow</h3>
            <div class="metric-value">${report.latestMetrics.integration?.workflow?.toFixed(2) || 'N/A'}ms</div>
        </div>
    </div>

    ${Object.keys(report.trends).length > 0 ? `
    <div class="trends">
        <h2>Performance Trends (Last 10 Runs)</h2>
        ${Object.entries(report.trends).map(([key, trend]) => `
            <div class="trend-item">
                <strong>${key.replace(/\./g, ' → ')}</strong><br>
                ${trend.first.toFixed(2)}ms → ${trend.last.toFixed(2)}ms 
                (${trend.change > 0 ? '+' : ''}${trend.change}%) ${trend.trend}
            </div>
        `).join('')}
    </div>
    ` : ''}

    <h2>Recent History</h2>
    <table>
        <thead>
            <tr>
                <th>Timestamp</th>
                <th>SQL Small</th>
                <th>SQL Medium</th>
                <th>SQL Large</th>
                <th>Max Conditions</th>
                <th>Array Ops</th>
                <th>Sequential</th>
                <th>Workflow</th>
            </tr>
        </thead>
        <tbody>
            ${report.history.map(entry => `
                <tr>
                    <td>${new Date(entry.timestamp).toLocaleString()}</td>
                    <td>${entry.results.sqlGeneration?.small?.toFixed(2) || 'N/A'}ms</td>
                    <td>${entry.results.sqlGeneration?.medium?.toFixed(2) || 'N/A'}ms</td>
                    <td>${entry.results.sqlGeneration?.large?.toFixed(2) || 'N/A'}ms</td>
                    <td>${entry.results.largeDataset?.maxConditions?.toFixed(2) || 'N/A'}ms</td>
                    <td>${entry.results.largeDataset?.largeArrayOps?.toFixed(2) || 'N/A'}ms</td>
                    <td>${entry.results.largeDataset?.sequential?.toFixed(2) || 'N/A'}ms</td>
                    <td>${entry.results.integration?.workflow?.toFixed(2) || 'N/A'}ms</td>
                </tr>
            `).join('')}
        </tbody>
    </table>
</body>
</html>
    `;

    return html;
  }

  saveHTMLReport(report) {
    const html = this.generateHTMLReport(report);
    const reportFile = path.join(RESULTS_DIR, `report-${Date.now()}.html`);
    fs.writeFileSync(reportFile, html, 'utf8');
    return reportFile;
  }
}

module.exports = PerformanceTracker;

