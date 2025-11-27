import React, { useState, useRef, useEffect, useImperativeHandle, forwardRef } from 'react';
import ChatMessage from './ChatMessage';
import './RightPanel.css';

const RightPanel = forwardRef(({ onShowReport }, ref) => {
    const [message, setMessage] = useState('');
    const [chatHistory, setChatHistory] = useState([
        {
            id: 1,
            message: "Hi! I'm your Test Automation Agent. How can I help you today?",
            isUser: false,
            timestamp: new Date()
        }
    ]);
    const [testState, setTestState] = useState('idle'); // idle, running, completed
    const [urlInput, setUrlInput] = useState('');
    const [showUrlInput, setShowUrlInput] = useState(false);
    const chatContainerRef = useRef(null);
    const fileInputRef = useRef(null);

    // Expose methods to parent
    useImperativeHandle(ref, () => ({
        triggerCommand: (commandText) => {
            setMessage(commandText);
            setTimeout(() => {
                addMessage(commandText, true);
                handleAgentResponse(commandText);
                setMessage('');
            }, 100);
        },
        loadHistory: (testName) => {
            // Sample history data for different tests
            const sampleHistories = {
                'Homepage DOM Validation - Production': [
                    { id: 101, message: "Start DOM Test for Homepage", isUser: true, timestamp: new Date() },
                    { id: 102, message: "Initializing DOM validation for https://example.com...", isUser: false, timestamp: new Date() },
                    { id: 103, message: "Found 45 elements. Checking accessibility compliance...", isUser: false, timestamp: new Date() },
                    { id: 104, message: "Test completed. Found 3 warnings.", isUser: false, timestamp: new Date() }
                ],
                'Checkout Page Visual Regression': [
                    { id: 201, message: "Run Checkout Flow Test", isUser: true, timestamp: new Date() },
                    { id: 202, message: "Starting checkout sequence...", isUser: false, timestamp: new Date() },
                    { id: 203, message: "Added item to cart. Proceeding to payment...", isUser: false, timestamp: new Date() },
                    { id: 204, message: "Payment successful. Order ID: #12345", isUser: false, timestamp: new Date() }
                ],
                'Full Sitemap Performance Benchmark - V1': [
                    { id: 301, message: "Check Login Performance", isUser: true, timestamp: new Date() },
                    { id: 302, message: "Measuring login latency...", isUser: false, timestamp: new Date() },
                    { id: 303, message: "Average response time: 240ms", isUser: false, timestamp: new Date() }
                ]
            };

            const history = sampleHistories[testName] || [
                { id: 999, message: `Loaded history for ${testName}`, isUser: false, timestamp: new Date() }
            ];

            setChatHistory(history);
            setTestState('completed');
        }
    }));

    // Dynamic suggested commands based on test state
    const getSuggestedCommands = () => {
        switch (testState) {
            case 'running':
                return ['Pause Test', 'Stop Test', 'View Progress', 'Check Logs'];
            case 'completed':
                return ['View Results', 'Re-run Test', 'Compare with Baseline', 'Download Report', 'Start New Test'];
            default:
                return ['Start DOM Test', 'Run Visual Comparison', 'View Last Report', 'Check Site Performance', 'Analyze Failures'];
        }
    };

    const previousTests = [
        { label: 'Homepage DOM Validation - Production', value: 'test1' },
        { label: 'Checkout Page Visual Regression', value: 'test2' },
        { label: 'Full Sitemap Performance Benchmark - V1', value: 'test3' }
    ];

    // Scroll to bottom when new messages are added
    useEffect(() => {
        if (chatContainerRef.current) {
            chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
        }
    }, [chatHistory]);

    const addMessage = (text, isUser, options = null, showInput = false) => {
        const newMessage = {
            id: Date.now(),
            message: text,
            isUser,
            options,
            timestamp: new Date()
        };
        setChatHistory(prev => [...prev, newMessage]);
        if (showInput) {
            setShowUrlInput(true);
        }
    };

    const handleFileUpload = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            addMessage(`Uploaded sitemap: ${file.name}`, true);
            setTimeout(() => {
                addMessage(
                    `✅ Sitemap "${file.name}" uploaded successfully! Analyzing ${Math.floor(Math.random() * 50 + 20)} URLs...`,
                    false
                );
                setTimeout(() => {
                    addMessage(
                        "Ready to start the test. Would you like to proceed?",
                        false,
                        [
                            { label: '▶️ Start Test Now', value: 'start_test' },
                            { label: '⚙️ Configure Test Settings', value: 'configure' }
                        ]
                    );
                }, 1500);
            }, 500);
        }
    };

    const handleAgentResponse = (userMessage) => {
        const lowerMessage = userMessage.toLowerCase();

        // Handle "Start DOM Test" or similar requests
        if (lowerMessage.includes('start') && (lowerMessage.includes('dom') || lowerMessage.includes('test'))) {
            setTimeout(() => {
                addMessage(
                    "Great! I'll help you start a DOM test. How would you like to provide the test target?",
                    false,
                    [
                        { label: '🔗 Enter URL', value: 'enter_url' },
                        { label: '📄 Upload Sitemap', value: 'upload_sitemap' },
                        { label: '🔄 Generate Sitemap', value: 'generate_sitemap' },
                        { label: '📋 Choose from Previous Tests', value: 'choose_previous' }
                    ]
                );
            }, 500);
        }
        // Handle Visual Comparison
        else if (lowerMessage.includes('visual') || lowerMessage.includes('comparison')) {
            setTimeout(() => {
                addMessage(
                    "I can help you run a visual comparison test. Please provide the baseline and target URLs, or select from previous tests.",
                    false,
                    previousTests
                );
            }, 500);
        }
        // Handle Performance Check
        else if (lowerMessage.includes('performance') || lowerMessage.includes('speed')) {
            setTimeout(() => {
                addMessage(
                    "I'll run a performance benchmark. Which site would you like me to analyze?",
                    false,
                    [
                        { label: '🌐 Enter URL', value: 'enter_url' },
                        ...previousTests.slice(0, 2)
                    ]
                );
            }, 500);
        }
        // Handle View Report
        else if (lowerMessage.includes('report') || lowerMessage.includes('result') || lowerMessage.includes('review')) {
            setTimeout(() => {
                addMessage(
                    "Here are your recent test reports. Which one would you like to view?",
                    false,
                    previousTests
                );
            }, 500);
        }
        // Handle Compare
        else if (lowerMessage.includes('compare')) {
            setTimeout(() => {
                addMessage(
                    "Select the baselines you want to compare:",
                    false,
                    previousTests
                );
            }, 500);
        }
        // Default response
        else {
            setTimeout(() => {
                addMessage(
                    "I understand you want to run a test. Could you please specify what type of test you'd like to run? (DOM Test, Visual Comparison, Performance Check, etc.)",
                    false
                );
            }, 500);
        }
    };

    const handleUrlSubmit = () => {
        if (urlInput.trim()) {
            addMessage(`Testing URL: ${urlInput}`, true);
            setShowUrlInput(false);
            setUrlInput('');

            setTimeout(() => {
                addMessage(
                    `✅ URL validated successfully! Found homepage with ${Math.floor(Math.random() * 30 + 10)} pages.`,
                    false
                );
                setTimeout(() => {
                    addMessage(
                        "Ready to start the DOM test. Would you like to proceed?",
                        false,
                        [
                            { label: '▶️ Start Test Now', value: 'start_test' },
                            { label: '⚙️ Configure Test Settings', value: 'configure' }
                        ]
                    );
                }, 1000);
            }, 800);
        }
    };

    const handleOptionClick = (option) => {
        // Add user's selection as a message
        addMessage(option.label, true);
        setShowUrlInput(false);

        // Respond based on the option
        setTimeout(() => {
            if (option.value === 'enter_url') {
                addMessage(
                    "Please enter the URL you'd like to test:",
                    false,
                    null,
                    true
                );
            } else if (option.value === 'upload_sitemap') {
                addMessage(
                    "Please upload your sitemap XML file:",
                    false
                );
                setTimeout(() => handleFileUpload(), 500);
            } else if (option.value === 'generate_sitemap') {
                addMessage("Enter the base URL to generate a sitemap:", false, null, true);
            } else if (option.value === 'choose_previous') {
                addMessage(
                    "Here are your previous test cases. Which one would you like to use?",
                    false,
                    previousTests
                );
            } else if (option.value === 'start_test') {
                setTestState('running');
                addMessage(
                    `✅ DOM test started! Running comprehensive checks...`,
                    false
                );
                setTimeout(() => {
                    addMessage(
                        "🔄 Test in progress: Checking DOM structure, validating elements, analyzing accessibility...",
                        false
                    );
                }, 2000);
                setTimeout(() => {
                    addMessage(
                        "✅ Test completed successfully! Found 3 issues and 27 passed checks.",
                        false,
                        [
                            { label: '📊 View Detailed Results', value: 'view_results' },
                            { label: '📥 Download Report', value: 'download' }
                        ]
                    );
                    setTestState('completed');
                }, 5000);
            } else if (option.value === 'view_results') {
                if (onShowReport) onShowReport();
                addMessage("Opening detailed test report...", false);
            } else if (option.value === 'configure') {
                addMessage(
                    "What would you like to configure?",
                    false,
                    [
                        { label: 'Test Depth Level', value: 'depth' },
                        { label: 'Element Selectors', value: 'selectors' },
                        { label: 'Timeout Settings', value: 'timeout' }
                    ]
                );
            } else if (option.value.startsWith('test')) {
                addMessage(
                    `Perfect! I'll start the test for "${option.label}". Initializing test environment...`,
                    false
                );
                setTimeout(() => {
                    addMessage(
                        "✅ Test started successfully! I'll notify you when it's complete.",
                        false
                    );
                    setTestState('running');
                }, 1500);
            }
        }, 500);
    };

    const handleSend = () => {
        if (message.trim()) {
            // Add user message
            addMessage(message, true);

            // Clear input
            setMessage('');

            // Generate agent response
            handleAgentResponse(message);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            if (showUrlInput) {
                handleUrlSubmit();
            } else {
                handleSend();
            }
        }
    };

    return (
        <aside className="right-panel">
            {/* Hidden file input */}
            <input
                ref={fileInputRef}
                type="file"
                accept=".xml,.txt"
                style={{ display: 'none' }}
                onChange={handleFileChange}
            />

            {/* Chat History */}
            <div className="chat-history" ref={chatContainerRef}>
                {chatHistory.map((msg) => (
                    <ChatMessage
                        key={msg.id}
                        message={msg.message}
                        isUser={msg.isUser}
                        options={msg.options}
                        onOptionClick={handleOptionClick}
                    />
                ))}

                {/* URL Input Field (appears in chat when needed) */}
                {showUrlInput && (
                    <div className="inline-url-input">
                        <input
                            type="url"
                            placeholder="Enter URL (e.g., https://example.com)"
                            value={urlInput}
                            onChange={(e) => setUrlInput(e.target.value)}
                            onKeyPress={handleKeyPress}
                            className="url-text-input"
                            autoFocus
                        />
                        <button onClick={handleUrlSubmit} className="url-submit-btn" disabled={!urlInput.trim()}>
                            Submit
                        </button>
                    </div>
                )}
            </div>

            {/* Input Section at Bottom */}
            <div className="input-section">
                {/* Suggested Commands - Dynamic based on test state */}
                <div className="suggested-section">
                    <p className="suggested-title">
                        {testState === 'running' ? 'TEST CONTROLS' : testState === 'completed' ? 'NEXT ACTIONS' : 'SUGGESTED COMMANDS'}
                    </p>
                    <div className="suggested-commands">
                        {getSuggestedCommands().map((command, index) => (
                            <button
                                key={index}
                                className="suggested-command-btn"
                                onClick={() => {
                                    setMessage(command);
                                    // Auto-send the suggested command
                                    setTimeout(() => {
                                        addMessage(command, true);
                                        handleAgentResponse(command);
                                    }, 100);
                                }}
                            >
                                {command}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Command Input */}
                <div className="command-input-wrapper">
                    <textarea
                        className="command-input"
                        placeholder="Ask me anything, like: 'Start a DOM test'..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        onKeyPress={handleKeyPress}
                        rows={2}
                    />

                    {/* Action Buttons */}
                    <div className="input-actions">
                        <div className="input-actions-left">
                            <button className="input-action-btn" onClick={handleFileUpload} aria-label="Attach file" title="Upload sitemap">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48" />
                                </svg>
                            </button>
                            <button className="input-action-btn" aria-label="Voice input">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
                                    <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                                    <line x1="12" x2="12" y1="19" y2="22" />
                                </svg>
                            </button>
                        </div>
                        <button
                            className="send-btn"
                            onClick={handleSend}
                            disabled={!message.trim()}
                            aria-label="Send message"
                        >
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="m22 2-7 20-4-9-9-4Z" />
                                <path d="M22 2 11 13" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </aside>
    );
});

export default RightPanel;
