import React from 'react';
import './TestReport.css';

const TestReport = ({ onClose, data }) => {
    // Default data if none provided
    const defaultData = {
        testName: "Test Report",
        status: "Unknown",
        duration: "-",
        timestamp: "-",
        summary: {
            total: 0,
            passed: 0,
            failed: 0,
            warnings: 0
        },
        performance: {
            pageLoadTime: "-",
            domContentLoaded: "-",
            timeToInteractive: "-",
            totalRequests: 0,
            totalSize: "-"
        },
        issues: [],
        warnings: [],
        passed: []
    };

    const testData = data || defaultData;

    return (
        <div className="test-report">
            <div className="report-header">
                <div>
                    <h1 className="report-title">{testData.testName}</h1>
                    <p className="report-meta">
                        Completed at {testData.timestamp} • Duration: {testData.duration}
                    </p>
                </div>
                <button className="report-close-btn" onClick={onClose} aria-label="Close report">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                </button>
            </div>

            {/* Summary Cards */}
            <div className="summary-cards">
                <div className="summary-card summary-card-total">
                    <div className="summary-card-value">{testData.summary.total}</div>
                    <div className="summary-card-label">Total Tests</div>
                </div>
                <div className="summary-card summary-card-success">
                    <div className="summary-card-value">{testData.summary.passed}</div>
                    <div className="summary-card-label">Passed</div>
                </div>
                <div className="summary-card summary-card-error">
                    <div className="summary-card-value">{testData.summary.failed}</div>
                    <div className="summary-card-label">Failed</div>
                </div>
                <div className="summary-card summary-card-warning">
                    <div className="summary-card-value">{testData.summary.warnings}</div>
                    <div className="summary-card-label">Warnings</div>
                </div>
            </div>

            {/* Performance Metrics */}
            <div className="report-section">
                <h2 className="section-title">Performance Metrics</h2>
                <div className="metrics-grid">
                    <div className="metric-item">
                        <div className="metric-label">Page Load Time</div>
                        <div className="metric-value">{testData.performance.pageLoadTime}</div>
                    </div>
                    <div className="metric-item">
                        <div className="metric-label">DOM Content Loaded</div>
                        <div className="metric-value">{testData.performance.domContentLoaded}</div>
                    </div>
                    <div className="metric-item">
                        <div className="metric-label">Time to Interactive</div>
                        <div className="metric-value">{testData.performance.timeToInteractive}</div>
                    </div>
                    <div className="metric-item">
                        <div className="metric-label">Total Requests</div>
                        <div className="metric-value">{testData.performance.totalRequests}</div>
                    </div>
                    <div className="metric-item">
                        <div className="metric-label">Total Size</div>
                        <div className="metric-value">{testData.performance.totalSize}</div>
                    </div>
                </div>
            </div>

            {/* Issues */}
            {testData.issues.length > 0 && (
                <div className="report-section">
                    <h2 className="section-title">Issues Found ({testData.issues.length})</h2>
                    <div className="issues-list">
                        {testData.issues.map((issue, index) => (
                            <div key={index} className={`issue-item severity-${issue.severity.toLowerCase()}`}>
                                <div className="issue-header">
                                    <span className="issue-type">{issue.type}</span>
                                    <span className={`issue-severity severity-${issue.severity.toLowerCase()}`}>
                                        {issue.severity}
                                    </span>
                                </div>
                                <div className="issue-element">{issue.element}</div>
                                <div className="issue-description">{issue.description}</div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Warnings */}
            {testData.warnings.length > 0 && (
                <div className="report-section">
                    <h2 className="section-title">Warnings ({testData.warnings.length})</h2>
                    <div className="warnings-list">
                        {testData.warnings.map((warning, index) => (
                            <div key={index} className="warning-item">
                                <svg className="warning-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
                                    <line x1="12" x2="12" y1="9" y2="13" />
                                    <line x1="12" x2="12.01" y1="17" y2="17" />
                                </svg>
                                <div>
                                    <div className="warning-element">{warning.element}</div>
                                    <div className="warning-description">{warning.description}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Passed Tests */}
            <div className="report-section">
                <h2 className="section-title">Passed Checks ({testData.passed.length})</h2>
                <div className="passed-list">
                    {testData.passed.map((item, index) => (
                        <div key={index} className="passed-item">
                            <svg className="check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <polyline points="20 6 9 17 4 12" />
                            </svg>
                            <span>{item}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default TestReport;
