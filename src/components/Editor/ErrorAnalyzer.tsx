import React, { useState, useEffect } from 'react';
import { FiAlertCircle, FiAlertTriangle, FiInfo, FiXCircle, FiClock, FiCheck, FiCpu, FiZap, FiChevronDown, FiArrowRight } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

interface CodeIssue {
    id: string;
    type: 'error' | 'warning' | 'info';
    message: string;
    line: number;
    column: number;
    severity: number; // 1-5
    code?: string;
    fixSuggestion?: string;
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
    const [expandedIssue, setExpandedIssue] = useState<string | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [analyzeProgress, setAnalyzeProgress] = useState(0);
    const [showInsights, setShowInsights] = useState(false);

    // Check for common issues in code
    useEffect(() => {
        if (!code || code.length < 10) return;

        setIsAnalyzing(true);
        setAnalyzeProgress(0);

        // Simulate progress loading
        const loadingInterval = setInterval(() => {
            setAnalyzeProgress(prev => {
                if (prev >= 100) {
                    clearInterval(loadingInterval);
                    return 100;
                }
                return prev + Math.random() * 10;
            });
        }, 100);

        // Simulate processing time
        const timer = setTimeout(() => {
            clearInterval(loadingInterval);
            setAnalyzeProgress(100);

            const newIssues: CodeIssue[] = [];
            const lines = code.split('\n');

            // JavaScript/TypeScript checks
            if (language === 'javascript' || language === 'typescript') {
                // Check for missing semicolons
                lines.forEach((line, index) => {
                    if (line.trim() && !line.trim().endsWith(';') &&
                        !line.trim().endsWith('{') &&
                        !line.trim().endsWith('}') &&
                        !line.trim().startsWith('//') &&
                        !line.trim().startsWith('import') &&
                        !line.trim().endsWith('(') &&
                        !line.includes('=>') &&
                        !line.includes('function')) {
                        newIssues.push({
                            id: `warning-${index}-semicolon`,
                            type: 'warning',
                            message: 'Missing semicolon',
                            line: index + 1,
                            column: line.length + 1,
                            severity: 2,
                            code: line,
                            fixSuggestion: `${line};`
                        });
                    }

                    // Check for console.log statements
                    if (line.includes('console.log(')) {
                        newIssues.push({
                            id: `info-${index}-console`,
                            type: 'info',
                            message: 'Console statement in production code',
                            line: index + 1,
                            column: line.indexOf('console.log'),
                            severity: 1,
                            code: line,
                            fixSuggestion: line.replace(/console\.log\(([^)]+)\);?/, '// console.log($1);'),
                            performance: {
                                impact: 10,
                                suggestion: 'Remove debug console statements in production code'
                            }
                        });
                    }

                    // Check for potential memory leaks
                    if (line.includes('addEventListener') && !code.includes('removeEventListener')) {
                        newIssues.push({
                            id: `warning-${index}-event-listener`,
                            type: 'warning',
                            message: 'Potential memory leak: event listener without removal',
                            line: index + 1,
                            column: line.indexOf('addEventListener'),
                            severity: 4,
                            code: line,
                            performance: {
                                impact: 70,
                                suggestion: 'Remember to remove event listeners in cleanup functions to prevent memory leaks'
                            }
                        });
                    }

                    // Check for unnecessarily complex conditions
                    if (line.includes('? true : false')) {
                        newIssues.push({
                            id: `info-${index}-condition`,
                            type: 'info',
                            message: 'Unnecessarily complex condition',
                            line: index + 1,
                            column: line.indexOf('? true : false'),
                            severity: 2,
                            code: line,
                            fixSuggestion: line.replace(/(\w+)\s*\?\s*true\s*:\s*false/, '$1'),
                            performance: {
                                impact: 15,
                                suggestion: 'Simplify `x ? true : false` to just `x`'
                            }
                        });
                    }

                    // Check for possible undefined variable
                    if (language === 'javascript' &&
                        /\b(let|const|var)\s+\w+\s*;/.test(line) &&
                        !/\b(let|const|var)\s+\w+\s*=/.test(line)) {
                        newIssues.push({
                            id: `warning-${index}-undefined`,
                            type: 'warning',
                            message: 'Variable declared but not initialized',
                            line: index + 1,
                            column: line.search(/\b(let|const|var)\s+\w+\s*;/) + 1,
                            severity: 3,
                            code: line
                        });
                    }
                });

                // Check for using let when const would work
                const variableDeclarations: { name: string, line: number, reassigned: boolean }[] = [];
                lines.forEach((line, index) => {
                    const letMatch = line.match(/\blet\s+(\w+)/);
                    if (letMatch) {
                        variableDeclarations.push({ name: letMatch[1], line: index, reassigned: false });
                    }

                    // Check for reassignment
                    variableDeclarations.forEach(variable => {
                        if (new RegExp(`\\b${variable.name}\\s*=`).test(line) && !line.includes(`let ${variable.name}`)) {
                            variable.reassigned = true;
                        }
                    });
                });

                variableDeclarations.forEach(variable => {
                    if (!variable.reassigned) {
                        newIssues.push({
                            id: `info-${variable.line}-const`,
                            type: 'info',
                            message: `Consider using 'const' instead of 'let' for '${variable.name}'`,
                            line: variable.line + 1,
                            column: lines[variable.line].indexOf('let') + 1,
                            severity: 1,
                            code: lines[variable.line],
                            fixSuggestion: lines[variable.line].replace('let', 'const'),
                            performance: {
                                impact: 5,
                                suggestion: "Using 'const' makes your code more predictable and easier to reason about"
                            }
                        });
                    }
                });
            }

            // CSS checks
            if (language === 'css') {
                lines.forEach((line, index) => {
                    if (line.includes('!important')) {
                        newIssues.push({
                            id: `warning-${index}-important`,
                            type: 'warning',
                            message: 'Avoid using !important',
                            line: index + 1,
                            column: line.indexOf('!important') + 1,
                            severity: 3,
                            code: line,
                            performance: {
                                impact: 40,
                                suggestion: 'Using !important can lead to specificity wars and make your CSS harder to maintain'
                            }
                        });
                    }

                    if (line.includes('px') && (line.includes('font-size') || line.includes('margin') || line.includes('padding'))) {
                        newIssues.push({
                            id: `info-${index}-px`,
                            type: 'info',
                            message: 'Consider using relative units (rem/em) instead of px',
                            line: index + 1,
                            column: line.indexOf('px') + 1,
                            severity: 2,
                            code: line,
                            fixSuggestion: line.replace(/(\d+)px/, '$1rem'),
                            performance: {
                                impact: 25,
                                suggestion: 'Using relative units improves accessibility and responsive design'
                            }
                        });
                    }
                });
            }

            // HTML checks
            if (language === 'html') {
                lines.forEach((line, index) => {
                    if (line.includes('<img') && !line.includes('alt=')) {
                        newIssues.push({
                            id: `error-${index}-alt`,
                            type: 'error',
                            message: 'Image missing alt attribute for accessibility',
                            line: index + 1,
                            column: line.indexOf('<img') + 1,
                            severity: 4,
                            code: line,
                            fixSuggestion: line.replace('<img', '<img alt="Description"')
                        });
                    }

                    if (line.includes('<div') && (line.includes('onclick=') || line.includes('onClick='))) {
                        newIssues.push({
                            id: `warning-${index}-click`,
                            type: 'warning',
                            message: 'Use <button> element for interactive elements',
                            line: index + 1,
                            column: line.indexOf('<div') + 1,
                            severity: 3,
                            code: line,
                            fixSuggestion: line.replace('<div', '<button type="button"').replace('</div>', '</button>')
                        });
                    }
                });
            }

            // Add mock error for demo purposes
            if (newIssues.length === 0 && code.length > 50) {
                const randomLine = Math.floor(Math.random() * lines.length);
                newIssues.push({
                    id: `error-${randomLine}-syntax`,
                    type: 'error',
                    message: 'Unexpected token',
                    line: randomLine + 1,
                    column: Math.floor(Math.random() * (lines[randomLine].length + 1)),
                    severity: 5,
                    code: lines[randomLine],
                    performance: {
                        impact: 90,
                        suggestion: 'Fix syntax error to prevent application crashes'
                    }
                });
            }

            setIssues(newIssues);
            setIsAnalyzing(false);

            // Auto-expand a section if there are issues
            if (newIssues.find(i => i.type === 'error')) {
                setExpandedType('error');
            } else if (newIssues.find(i => i.type === 'warning')) {
                setExpandedType('warning');
            } else if (newIssues.find(i => i.performance)) {
                setExpandedType('performance');
            } else if (newIssues.length > 0) {
                setExpandedType('info');
            }
        }, 1500);

        return () => {
            clearTimeout(timer);
            clearInterval(loadingInterval);
        };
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
                return <FiClock className="w-4 h-4 text-editor-accent" />;
            default:
                return null;
        }
    };

    const getIssueColor = (type: string) => {
        switch (type) {
            case 'error':
                return 'text-red-500 border-red-500';
            case 'warning':
                return 'text-yellow-500 border-yellow-500';
            case 'info':
                return 'text-blue-500 border-blue-500';
            default:
                return 'text-editor-accent border-editor-accent';
        }
    };

    // Get performance color based on impact
    const getPerformanceColor = (impact: number) => {
        if (impact > 70) return 'bg-red-500';
        if (impact > 40) return 'bg-yellow-500';
        return 'bg-green-500';
    };

    // Calculate overall code quality
    const calculateCodeQuality = () => {
        if (issues.length === 0) return 100;

        const errorPenalty = errorCount * 20;
        const warningPenalty = warningCount * 5;
        const infoPenalty = infoCount * 1;

        const totalPenalty = errorPenalty + warningPenalty + infoPenalty;
        return Math.max(0, Math.min(100, 100 - totalPenalty));
    };

    const codeQuality = calculateCodeQuality();

    const getQualityColor = () => {
        if (codeQuality >= 80) return 'text-green-500';
        if (codeQuality >= 60) return 'text-yellow-500';
        return 'text-red-500';
    };

    return (
        <div className="h-full flex flex-col bg-editor-bg border-l border-editor-border overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between px-3 py-2 bg-editor-sidebar border-b border-editor-border">
                <div className="flex items-center">
                    <FiZap className="w-4 h-4 text-editor-accent mr-2" />
                    <div className="text-xs font-semibold text-editor-text">CODE ANALYSIS</div>
                </div>

                {isAnalyzing ? (
                    <div className="flex items-center">
                        <div className="w-3 h-3 border-2 border-editor-border border-t-editor-accent rounded-full animate-spin mr-1.5"></div>
                        <span className="text-xs text-editor-text-dim">
                            {analyzeProgress < 100 ? `${Math.round(analyzeProgress)}%` : 'Complete'}
                        </span>
                    </div>
                ) : (
                    <div className={`text-xs font-medium ${getQualityColor()}`}>
                        {codeQuality}% Quality
                    </div>
                )}
            </div>

            {/* Issues summary */}
            <div className="flex bg-editor-sidebar border-b border-editor-border">
                <motion.button
                    className={`flex-1 flex items-center justify-center py-1.5 ${expandedType === 'error' ? 'bg-editor-bg' : ''}`}
                    onClick={() => setExpandedType(expandedType === 'error' ? null : 'error')}
                    whileHover={{ backgroundColor: expandedType === 'error' ? '#141419' : '#2a2a36' }}
                >
                    <FiAlertCircle className={`w-3.5 h-3.5 mr-1 ${errorCount > 0 ? 'text-red-500' : 'text-gray-500'}`} />
                    <span className={`text-xs ${errorCount > 0 ? 'text-editor-text' : 'text-editor-text-dim'}`}>
                        {errorCount}
                    </span>
                </motion.button>

                <motion.button
                    className={`flex-1 flex items-center justify-center py-1.5 ${expandedType === 'warning' ? 'bg-editor-bg' : ''}`}
                    onClick={() => setExpandedType(expandedType === 'warning' ? null : 'warning')}
                    whileHover={{ backgroundColor: expandedType === 'warning' ? '#141419' : '#2a2a36' }}
                >
                    <FiAlertTriangle className={`w-3.5 h-3.5 mr-1 ${warningCount > 0 ? 'text-yellow-500' : 'text-gray-500'}`} />
                    <span className={`text-xs ${warningCount > 0 ? 'text-editor-text' : 'text-editor-text-dim'}`}>
                        {warningCount}
                    </span>
                </motion.button>

                <motion.button
                    className={`flex-1 flex items-center justify-center py-1.5 ${expandedType === 'info' ? 'bg-editor-bg' : ''}`}
                    onClick={() => setExpandedType(expandedType === 'info' ? null : 'info')}
                    whileHover={{ backgroundColor: expandedType === 'info' ? '#141419' : '#2a2a36' }}
                >
                    <FiInfo className={`w-3.5 h-3.5 mr-1 ${infoCount > 0 ? 'text-blue-500' : 'text-gray-500'}`} />
                    <span className={`text-xs ${infoCount > 0 ? 'text-editor-text' : 'text-editor-text-dim'}`}>
                        {infoCount}
                    </span>
                </motion.button>

                <motion.button
                    className={`flex-1 flex items-center justify-center py-1.5 ${expandedType === 'performance' ? 'bg-editor-bg' : ''}`}
                    onClick={() => setExpandedType(expandedType === 'performance' ? null : 'performance')}
                    whileHover={{ backgroundColor: expandedType === 'performance' ? '#141419' : '#2a2a36' }}
                >
                    <FiClock className={`w-3.5 h-3.5 mr-1 ${performanceIssues > 0 ? 'text-editor-accent' : 'text-gray-500'}`} />
                    <span className={`text-xs ${performanceIssues > 0 ? 'text-editor-text' : 'text-editor-text-dim'}`}>
                        {performanceIssues}
                    </span>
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
                                        key={issue.id}
                                        className={`border-l-2 ${getIssueColor(issue.type)} m-2 mb-3 bg-editor-bg rounded-r-md overflow-hidden`}
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                    >
                                        <div
                                            className="p-2 cursor-pointer hover:bg-editor-sidebar"
                                            onClick={() => setExpandedIssue(expandedIssue === issue.id ? null : issue.id)}
                                        >
                                            <div className="flex items-start">
                                                <div className="mt-0.5">
                                                    {expandedType === 'performance' ? getIcon('performance') : getIcon(issue.type)}
                                                </div>
                                                <div className="ml-2 flex-1">
                                                    <div className="font-medium text-xs text-editor-text">{issue.message}</div>
                                                    <div className="text-[10px] text-editor-text-dim">
                                                        Line {issue.line}, Column {issue.column}
                                                    </div>
                                                </div>
                                                <FiChevronDown
                                                    className={`w-3.5 h-3.5 text-editor-text-dim transition-transform ${expandedIssue === issue.id ? 'rotate-180' : ''
                                                        }`}
                                                />
                                            </div>
                                        </div>

                                        <AnimatePresence>
                                            {expandedIssue === issue.id && (
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: 'auto', opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    transition={{ duration: 0.2 }}
                                                    className="overflow-hidden"
                                                >
                                                    {issue.code && (
                                                        <div className="px-3 py-2 bg-editor-sidebar border-t border-b border-editor-border">
                                                            <pre className="text-[10px] font-mono p-1 bg-editor-bg rounded overflow-x-auto text-editor-text-dim">
                                                                {issue.code}
                                                            </pre>
                                                        </div>
                                                    )}

                                                    {issue.fixSuggestion && (
                                                        <div className="p-2 flex flex-col">
                                                            <div className="flex items-center">
                                                                <FiArrowRight className="w-3 h-3 text-editor-accent mr-1" />
                                                                <span className="text-[10px] font-medium text-editor-accent">Suggested fix:</span>
                                                            </div>
                                                            <pre className="text-[10px] font-mono p-1 mt-1 bg-editor-bg rounded overflow-x-auto text-editor-text">
                                                                {issue.fixSuggestion}
                                                            </pre>
                                                            <button className="self-end mt-1 px-2 py-0.5 bg-editor-accent text-white text-[10px] rounded">
                                                                Apply Fix
                                                            </button>
                                                        </div>
                                                    )}

                                                    {issue.performance && (
                                                        <div className="p-2 border-t border-editor-border">
                                                            <div className="flex items-center mb-1">
                                                                <FiCpu className="w-3 h-3 text-editor-accent mr-1" />
                                                                <span className="text-[10px] font-medium text-editor-text">Performance impact:</span>
                                                            </div>
                                                            <div className="flex items-center mb-2">
                                                                <div className="w-full h-1.5 bg-editor-border rounded-full overflow-hidden">
                                                                    <div
                                                                        className={`h-full rounded-full ${getPerformanceColor(issue.performance.impact)}`}
                                                                        style={{ width: `${issue.performance.impact}%` }}
                                                                    />
                                                                </div>
                                                                <span className="ml-2 text-[10px] font-medium text-editor-text-dim">
                                                                    {issue.performance.impact}%
                                                                </span>
                                                            </div>
                                                            <div className="text-[10px] text-editor-text bg-editor-sidebar p-2 rounded">
                                                                {issue.performance.suggestion}
                                                            </div>
                                                        </div>
                                                    )}
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </motion.div>
                                ))}

                            {issues.filter(issue => {
                                if (expandedType === 'performance') {
                                    return issue.performance;
                                }
                                return issue.type === expandedType;
                            }).length === 0 && (
                                    <div className="p-6 text-center">
                                        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-editor-sidebar mb-2">
                                            <FiCheck className="w-6 h-6 text-green-500" />
                                        </div>
                                        <div className="text-sm font-medium text-editor-text">No {expandedType} issues found</div>
                                        <div className="text-xs text-editor-text-dim mt-1">
                                            Your code looks good in this category!
                                        </div>
                                    </div>
                                )}
                        </motion.div>
                    )}
                </AnimatePresence>

                {!expandedType && (
                    <div className="p-6 text-center">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-editor-sidebar mb-3">
                            <FiZap className="w-8 h-8 text-editor-accent" />
                        </div>
                        <div className="text-sm font-medium text-editor-text">Code Analysis Complete</div>
                        <div className="text-xs text-editor-text-dim mt-1 mb-4">
                            Select an issue category to view details
                        </div>

                        <button
                            className="px-3 py-1.5 text-xs bg-editor-sidebar hover:bg-editor-border text-editor-text rounded-md flex items-center mx-auto"
                            onClick={() => setShowInsights(!showInsights)}
                        >
                            <FiCpu className="w-3.5 h-3.5 mr-1.5" />
                            {showInsights ? 'Hide Insights' : 'Show AI Insights'}
                        </button>

                        <AnimatePresence>
                            {showInsights && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="mt-4 text-left bg-editor-sidebar p-3 rounded-md overflow-hidden"
                                >
                                    <div className="text-xs font-medium text-editor-text mb-2">AI Code Insights</div>
                                    <div className="text-[11px] text-editor-text-dim space-y-2">
                                        <p>Your code style is generally good with consistent indentation.</p>
                                        <p>Consider adding more comments for complex logic sections.</p>
                                        <p>The code structure follows best practices but could benefit from more modularization.</p>
                                        <div className="flex items-center mt-2 pt-2 border-t border-editor-border">
                                            <div className={`text-sm font-bold ${getQualityColor()}`}>
                                                {codeQuality}%
                                            </div>
                                            <div className="text-[10px] ml-2 text-editor-text-dim">Overall Quality Score</div>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                )}
            </div>
        </div>
    );
}