import React, { useState, useEffect, useRef } from 'react';
import Sidebar from './components/Sidebar/Sidebar';
import MainContent from './components/MainContent/MainContent';
import RightPanel from './components/RightPanel/RightPanel';
import './App.css';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);
  const [showReport, setShowReport] = useState(false);
  const [selectedReport, setSelectedReport] = useState(null);
  const rightPanelRef = useRef(null);

  // Mock data for reports
  const testReports = {
    'Homepage DOM Validation - Production': {
      testName: "Homepage DOM Validation - Production",
      status: "Completed",
      duration: "2m 34s",
      timestamp: "Today, 10:23 AM",
      summary: { total: 30, passed: 27, failed: 3, warnings: 5 },
      performance: { pageLoadTime: "1.24s", domContentLoaded: "0.89s", timeToInteractive: "1.52s", totalRequests: 42, totalSize: "2.3 MB" },
      issues: [
        { type: "Error", element: "#navigation-menu", description: "Missing aria-label attribute", severity: "High" },
        { type: "Error", element: ".product-card img", description: "Alt text missing on 3 images", severity: "Medium" }
      ],
      warnings: [{ element: ".footer-links", description: "Contrast ratio below WCAG AA standard" }],
      passed: ["HTML5 semantic elements properly used", "Meta tags present and valid"]
    },
    'Checkout Page Visual Regression': {
      testName: "Checkout Page Visual Regression",
      status: "Failed",
      duration: "1m 12s",
      timestamp: "Yesterday, 4:45 PM",
      summary: { total: 15, passed: 12, failed: 3, warnings: 0 },
      performance: { pageLoadTime: "2.1s", domContentLoaded: "1.5s", timeToInteractive: "2.8s", totalRequests: 65, totalSize: "4.1 MB" },
      issues: [
        { type: "Visual", element: ".checkout-btn", description: "Button color mismatch (expected #007bff, got #0056b3)", severity: "High" },
        { type: "Layout", element: ".order-summary", description: "Padding incorrect on mobile view", severity: "Medium" }
      ],
      warnings: [],
      passed: ["Payment form inputs visible", "Security badges displayed"]
    },
    'Full Sitemap Performance Benchmark - V1': {
      testName: "Full Sitemap Performance Benchmark - V1",
      status: "Passed",
      duration: "15m 45s",
      timestamp: "Nov 25, 09:00 AM",
      summary: { total: 120, passed: 120, failed: 0, warnings: 12 },
      performance: { pageLoadTime: "0.8s (avg)", domContentLoaded: "0.5s (avg)", timeToInteractive: "1.1s (avg)", totalRequests: 28, totalSize: "1.5 MB" },
      issues: [],
      warnings: [{ element: "Global", description: "Some images not lazy-loaded" }],
      passed: ["All pages load under 2s", "No 404 errors found"]
    },
    'Product Detail Page Comparison': {
      testName: "Product Detail Page Comparison",
      status: "Completed",
      duration: "45s",
      timestamp: "Nov 24, 2:30 PM",
      summary: { total: 25, passed: 24, failed: 1, warnings: 2 },
      performance: { pageLoadTime: "1.1s", domContentLoaded: "0.7s", timeToInteractive: "1.3s", totalRequests: 35, totalSize: "1.8 MB" },
      issues: [{ type: "Content", element: ".product-desc", description: "Description text truncated incorrectly", severity: "Low" }],
      warnings: [{ element: ".reviews-section", description: "Loading skeleton visible too long" }],
      passed: ["Price displayed correctly", "Add to cart functional"]
    }
  };

  useEffect(() => {
    // Check for saved theme preference or default to light mode
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setIsDarkMode(true);
      document.documentElement.setAttribute('data-theme', 'dark');
    }

    // Check for saved sidebar state
    const savedSidebarState = localStorage.getItem('sidebarExpanded');
    if (savedSidebarState !== null) {
      setIsSidebarExpanded(savedSidebarState === 'true');
    }
  }, []);

  const toggleDarkMode = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    localStorage.setItem('theme', newMode ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', newMode ? 'dark' : 'light');
  };

  const toggleSidebar = () => {
    const newState = !isSidebarExpanded;
    setIsSidebarExpanded(newState);
    localStorage.setItem('sidebarExpanded', newState.toString());
  };

  const handleActionClick = (command) => {
    console.log('App: handleActionClick called with:', command);
    if (rightPanelRef.current) {
      console.log('App: rightPanelRef is valid, calling triggerCommand');
      rightPanelRef.current.triggerCommand(command);
    } else {
      console.error('App: rightPanelRef is NULL');
    }
  };

  const handleHistoryClick = (item) => {
    console.log('App: handleHistoryClick called with:', item);
    const report = testReports[item] || {
      testName: item,
      status: "Unknown",
      duration: "-",
      timestamp: "-",
      summary: { total: 0, passed: 0, failed: 0, warnings: 0 },
      performance: { pageLoadTime: "-", domContentLoaded: "-", timeToInteractive: "-", totalRequests: 0, totalSize: "-" },
      issues: [],
      warnings: [],
      passed: []
    };
    setSelectedReport(report);
    setShowReport(true);
    if (rightPanelRef.current) {
      console.log('App: rightPanelRef is valid, calling loadHistory');
      rightPanelRef.current.loadHistory(item);
    } else {
      console.error('App: rightPanelRef is NULL');
    }
  };

  return (
    <div className="app">
      <Sidebar
        onToggleDarkMode={toggleDarkMode}
        isDarkMode={isDarkMode}
        isExpanded={isSidebarExpanded}
        onToggleSidebar={toggleSidebar}
        onHistoryClick={handleHistoryClick}
      />
      <MainContent
        showReport={showReport}
        onCloseReport={() => setShowReport(false)}
        onActionClick={handleActionClick}
        reportData={selectedReport}
      />
      <RightPanel
        ref={rightPanelRef}
        onShowReport={() => setShowReport(true)}
      />
    </div>
  );
}

export default App;
