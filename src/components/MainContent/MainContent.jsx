import React from 'react';
import './MainContent.css';
import TestReport from './TestReport';

const MainContent = ({ showReport, onCloseReport, onActionClick, reportData }) => {
    const actionCards = [
        {
            title: 'Start',
            subtitle: 'a new test',
            command: 'Start DOM Test',
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <polygon points="10 8 16 12 10 16 10 8" />
                </svg>
            )
        },
        {
            title: 'Review',
            subtitle: 'previous results',
            command: 'View Last Report',
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
            )
        },
        {
            title: 'Compare',
            subtitle: 'baselines',
            command: 'Compare with Baseline',
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="7" height="7" />
                    <rect x="14" y="3" width="7" height="7" />
                    <rect x="14" y="14" width="7" height="7" />
                    <rect x="3" y="14" width="7" height="7" />
                </svg>
            )
        }
    ];

    if (showReport) {
        return (
            <main className="main-content">
                <TestReport onClose={onCloseReport} data={reportData} />
            </main>
        );
    }

    return (
        <main className="main-content">
            <div className="main-content-inner">
                {/* Welcome Section */}
                <div className="welcome-section">
                    <h1 className="welcome-title">Welcome back, Andria <span className="wave-emoji">👋</span></h1>
                    <p className="welcome-subtitle">What would you like to test today?</p>
                </div>

                {/* Prompt Text */}
                <p className="prompt-text">
                    I'm ready to run tests or generate insights. What would you like to do?
                </p>

                {/* Action Cards */}
                <div className="action-cards">
                    {actionCards.map((card, index) => (
                        <button
                            key={index}
                            className="action-card hover-lift"
                            onClick={() => {
                                if (onActionClick) onActionClick(card.command);
                            }}
                        >
                            <div className="action-card-icon">
                                {card.icon}
                            </div>
                            <div className="action-card-content">
                                <h3 className="action-card-title">{card.title}</h3>
                                <p className="action-card-subtitle">{card.subtitle}</p>
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        </main>
    );
};

export default MainContent;
