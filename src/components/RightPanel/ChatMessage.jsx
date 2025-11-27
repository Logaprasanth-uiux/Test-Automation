import React from 'react';
import './ChatMessage.css';

const ChatMessage = ({ message, isUser, options, onOptionClick }) => {
    return (
        <div className={`chat-message ${isUser ? 'user-message' : 'agent-message'}`}>
            <div className="message-bubble">
                {!isUser && (
                    <div className="agent-avatar">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
                            <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                        </svg>
                    </div>
                )}
                <div className="message-content">
                    <p className="message-text">{message}</p>
                    {options && options.length > 0 && (
                        <div className="message-options">
                            {options.map((option, index) => (
                                <button
                                    key={index}
                                    className="message-option-btn"
                                    onClick={() => onOptionClick(option)}
                                >
                                    {option.label}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ChatMessage;
