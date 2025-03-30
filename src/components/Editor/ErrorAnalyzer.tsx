import React, { useState, useEffect } from 'react';
import { FiAlertCircle, FiAlertTriangle, FiInfo, FiXCircle, FiClock } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

interface CodeIssue {
    type: 'error' | 'warning' | 'info';
    message: string;
    line: number;
    severity: number; // 1-5
    performance?: {
        impact: number; // 0-100
        suggestion: string;
    };
}

interface ErrorAnalyzerProps {
    code: string;
    language: string;
}

export default function ErrorAnalyzer({ code, language }: ErrorAnalyzerProps) {
    const [issues, setIssues] = useState<CodeIssue[]>([]);
    const [expandedType, setExpandedType] = useState<'error' | 'warning' | 'info' | 'performance' | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);

    // Check for common issues in code
    useEffect(() => {
        if (!code || code.length < 10) return;

        setIsAnalyzing(true);

        // Simulate processing time
        const timer = setTimeout(() => {
            const newIssues: CodeIssue[] = [];
            const lines = code.split('\n');

            // Check for basic issues based on language
            lines.forEach((line, index) => {
                // JavaScript/TypeScript checks
                if (language === 'javascript' || language === 'typescript') {
                    // Check for missing semicolons
                    if (line.trim() && !line.trim().endsWith(';') &&
                        !line.trim().endsWith('{') &&
                        !line.trim().endsWith('}') &&
                        !line.trim().startsWith('//') &&
                        !line.trim().startsWith('import') &&
                        !line.trim().endsWith('(') &&
                        !line.includes('=>') &&
                        !line.includes('function')) {
                        newIssues.push({
                            type: 'warning',
                            message: 'Missing semicolon',
                            line: index + 1,
                            severity: 2
                        });
                    }

                    // Check for console.log statements
                    if (line.includes('console.log(')) {
                        newIssues.push({
                            type: 'info',
                            message: 'Console statement in code',
                            line: index + 1,
                            severity: 1,
                            performance: {
                                impact: 10,
                                suggestion: 'Remove debug console statements in production code'
                            }
                        });
                    }

                    // Check for potential memory leaks
                    if (line.includes('addEventListener') && !code.includes('removeEventListener')) {
                        newIssues.push({
                            type: 'warning',
                            message: 'Potential memory leak: event listener without removal',
                            line: index + 1,
                            severity: 4,
                            performance: {
                                impact: 70,
                                suggestion: 'Remember to remove event listeners to prevent memory leaks'
                            }
                        });
                    }

                    // Check for unnecessarily complex conditions
                    if (line.includes('? true : false')) {
                        newIssues.push({
                            type: 'info',
                            message: 'Unnecessarily complex condition',
                            line: index + 1,
                            severity: 2,
                            performance: {
                                impact: 15,
                                suggestion: 'Simplify `x ? true : false` to just `x`'
                            }
                        });
                    }
                }

                // CSS checks
                if (language === 'css') {
                    if (line.includes('!important')) {
                        newIssues.push({
                            type: 'warning',
                            message: 'Avoid using !important',
                            line: index + 1,
                            severity: 3
                        });
                    }
                }

                // HTML checks
                if (language === 'html') {
                    if (line.includes('<img') && !line.includes('alt=')) {
                        newIssues.push({
                            type: 'error',
                            message: 'Image missing alt attribute for accessibility',
                            line: index + 1,
                            severity: 4
                        });
                    }
                }
            });

            // Add mock error for demo purposes
            if (newIssues.length === 0 && code.length > 50) {
                const randomLine = Math.floor(Math.random() * lines.length);
                newIssues.push({
                    type: 'error',
                    message: 'Unexpected token',
                    line: randomLine + 1,
                    severity: 5,
                    performance: {
                        impact: 90,
                        suggestion: 'Check syntax near this line'
                    }
                });
            }

            setIssues(newIssues);
            setIsAnalyzing(false);
        }, 1000);

        return () => clearTimeout(timer);
    }, [code, language]);

    // Count issues by type
    const errorCount = issues.filter(issue => issue.type === 'error').length;
    const warningCount = issues.filter(issue => issue.type === 'warning').length;
    const infoCount = issues.filter(issue => issue.type === 'info').length;
    const performanceIssues = issues.filter(issue => issue.performance).length;

    // Get icon by issue type
    const getIcon = (type: string) => {
        switch (type) {
            case 'error':
                return <FiAlertCircle className="w-4 h-4 text-red-500" />;
            case 'warning':
                return <FiAlertTriangle className="w-4 h-4 text-yellow-500" />;
            case 'info':
                return <FiInfo className="w-4 h-4 text-blue-500" />;
            case 'performance':
                return <FiClock className="w-4 h-4 text-purple-500" />;
            default:
                return null;
        }
    };

    return (
        <div className="h-full flex flex-col bg-[#1e1e1e] border-l border-gray-800 overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between px-3 py-2 bg-[#252526] border-b border-gray-800">
                <div className="text-xs font-semibold">CODE ANALYSIS</div>
                {isAnalyzing && (
                    <div className="flex items-center">
                        <div className="w-3 h-3 border-2 border-gray-600 border-t-blue-400 rounded-full animate-spin mr-1"></div>
                        <span className="text-xs text-gray-400">Analyzing...</span>
                    </div>
                )}
            </div>

            {/* Issues summary */}
            <div className="flex border-b border-gray-800 bg-[#252526]">
                <motion.button
                    className={`flex-1 flex items-center justify-center py-1 ${expandedType === 'error' ? 'bg-[#1e1e1e]' : ''}`}
                    onClick={() => setExpandedType(expandedType === 'error' ? null : 'error')}
                    whileHover={{ backgroundColor: expandedType === 'error' ? '#1e1e1e' : '#333' }}
                >
                    <FiAlertCircle className={`w-3 h-3 mr-1 ${errorCount > 0 ? 'text-red-500' : 'text-gray-500'}`} />
                    <span className="text-xs">{errorCount}</span>
                </motion.button>

                <motion.button
                    className={`flex-1 flex items-center justify-center py-1 ${expandedType === 'warning' ? 'bg-[#1e1e1e]' : ''}`}
                    onClick={() => setExpandedType(expandedType === 'warning' ? null : 'warning')}
                    whileHover={{ backgroundColor: expandedType === 'warning' ? '#1e1e1e' : '#333' }}
                >
                    <FiAlertTriangle className={`w-3 h-3 mr-1 ${warningCount > 0 ? 'text-yellow-500' : 'text-gray-500'}`} />
                    <span className="text-xs">{warningCount}</span>
                </motion.button>

                <motion.button
                    className={`flex-1 flex items-center justify-center py-1 ${expandedType === 'info' ? 'bg-[#1e1e1e]' : ''}`}
                    onClick={() => setExpandedType(expandedType === 'info' ? null : 'info')}
                    whileHover={{ backgroundColor: expandedType === 'info' ? '#1e1e1e' : '#333' }}
                >
                    <FiInfo className={`w-3 h-3 mr-1 ${infoCount > 0 ? 'text-blue-500' : 'text-gray-500'}`} />
                    <span className="text-xs">{infoCount}</span>
                </motion.button>

                <motion.button
                    className={`flex-1 flex items-center justify-center py-1 ${expandedType === 'performance' ? 'bg-[#1e1e1e]' : ''}`}
                    onClick={() => setExpandedType(expandedType === 'performance' ? null : 'performance')}
                    whileHover={{ backgroundColor: expandedType === 'performance' ? '#1e1e1e' : '#333' }}
                >
                    <FiClock className={`w-3 h-3 mr-1 ${performanceIssues > 0 ? 'text-purple-500' : 'text-gray-500'}`} />
                    <span className="text-xs">{performanceIssues}</span>
                </motion.button>
            </div>

            {/* Issues list */}
            <div className="flex-1 overflow-y-auto">
                <AnimatePresence>
                    {expandedType && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="divide-y divide-gray-800"
                        >
                            {issues
                                .filter(issue => {
                                    if (expandedType === 'performance') {
                                        return issue.performance;
                                    }
                                    return issue.type === expandedType;
                                })
                                .map((issue, index) => (
                                    <motion.div
                                        key={index}
                                        className="p-2 text-xs hover:bg-[#2a2d2e]"
                                        initial={{ y: -10, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        transition={{ delay: index * 0.05 }}
                                    >
                                        <div className="flex items-start">
                                            {expandedType === 'performance' ? getIcon('performance') : getIcon(issue.type)}
                                            <div className="ml-2 flex-1">
                                                <div className="font-medium">{issue.message}</div>
                                                <div className="text-gray-400">Line {issue.line}</div>

                                                {issue.performance && (
                                                    <div className="mt-1">
                                                        <div className="flex items-center">
                                                            <span className="text-gray-400 mr-1">Performance impact:</span>
                                                            <div className="w-20 h-1.5 bg-gray-700 rounded-full overflow-hidden">
                                                                <div
                                                                    className="h-full rounded-full"
                                                                    style={{
                                                                        width: `${issue.performance.impact}%`,
                                                                        backgroundColor: issue.performance.impact > 66
                                                                            ? '#EF4444'
                                                                            : issue.performance.impact > 33
                                                                                ? '#F59E0B'
                                                                                : '#10B981'
                                                                    }}
                                                                />
                                                            </div>
                                                        </div>
                                                        <div className="mt-1 text-gray-300">{issue.performance.suggestion}</div>
                                                    </div>
                                                )}
                                            </div>

                                            <button className="text-gray-500 hover:text-white">
                                                <FiXCircle className="w-3.5 h-3.5" />
                                            </button>
                                        </div>
                                    </motion.div>
                                ))}

                            {issues.filter(issue => {
                                if (expandedType === 'performance') {
                                    return issue.performance;
                                }
                                return issue.type === expandedType;
                            }).length === 0 && (
                                    <div className="p-6 text-center text-gray-500 text-xs">
                                        No {expandedType} issues found
                                    </div>
                                )}
                        </motion.div>
                    )}
                </AnimatePresence>

                {!expandedType && (
                    <div className="p-6 text-center text-gray-500 text-xs">
                        Select an issue type to view details
                    </div>
                )}
            </div>
        </div>
    );
}