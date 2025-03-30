import React, { useState, useEffect } from 'react';
import { FiZap, FiThumbsUp, FiThumbsDown, FiX, FiCheck, FiCpu } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

interface AICodeSuggestionsProps {
    code: string;
    language: string;
    onAcceptSuggestion: (suggestion: string) => void;
}

interface Suggestion {
    content: string;
    type: 'completion' | 'optimization' | 'fix' | 'doc';
    confidence: number; // 0-100
}

export default function AICodeSuggestions({
    code,
    language,
    onAcceptSuggestion
}: AICodeSuggestionsProps) {
    const [isVisible, setIsVisible] = useState(false);
    const [suggestion, setSuggestion] = useState<Suggestion | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isTyping, setIsTyping] = useState(false);
    const [loadingProgress, setLoadingProgress] = useState(0);
    const [suggestionsCount, setSuggestionsCount] = useState(0);

    // Mock AI code suggestions
    const generateSuggestion = (currentCode: string, lang: string) => {
        setIsLoading(true);
        setLoadingProgress(0);

        // Simulate progress loading
        const loadingInterval = setInterval(() => {
            setLoadingProgress(prev => {
                if (prev >= 100) {
                    clearInterval(loadingInterval);
                    return 100;
                }
                return prev + Math.random() * 15;
            });
        }, 200);

        // Simulate API call
        setTimeout(() => {
            clearInterval(loadingInterval);
            setLoadingProgress(100);

            // Get a suggestion based on language and code content
            let mockSuggestion: Suggestion = {
                content: '',
                type: 'completion',
                confidence: 85 + Math.floor(Math.random() * 10)
            };

            if (lang === 'javascript' || lang === 'typescript') {
                if (currentCode.includes('function') && !currentCode.includes('return')) {
                    mockSuggestion = {
                        content: `// Add a return statement
return result;`,
                        type: 'completion',
                        confidence: 92
                    };
                } else if (currentCode.includes('useState')) {
                    mockSuggestion = {
                        content: `// Add an effect hook
useEffect(() => {
  // Fetch data when component mounts
  const fetchData = async () => {
    try {
      const response = await fetch('https://api.example.com/data');
      const data = await response.json();
      setData(data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };
  
  fetchData();
}, []);`,
                        type: 'completion',
                        confidence: 88
                    };
                } else if (currentCode.includes('for (') || currentCode.includes('forEach')) {
                    mockSuggestion = {
                        content: `// Consider using map() for better readability and avoiding side effects
const newArray = items.map(item => transformItem(item));`,
                        type: 'optimization',
                        confidence: 78
                    };
                } else if (currentCode.includes('catch')) {
                    mockSuggestion = {
                        content: `// Add more specific error handling
if (error instanceof NetworkError) {
  notifyUserOfConnectionIssue();
} else if (error instanceof ValidationError) {
  highlightInvalidFields(error.fields);
} else {
  console.error('Unexpected error:', error);
  notifyUserOfUnexpectedError();
}`,
                        type: 'fix',
                        confidence: 85
                    };
                } else {
                    mockSuggestion = {
                        content: `/**
 * This function processes the input data and returns a transformed result.
 * @param {Object} data - The input data to process
 * @returns {Object} The processed data object
 */`,
                        type: 'doc',
                        confidence: 94
                    };
                }
            } else if (lang === 'html') {
                mockSuggestion = {
                    content: `<!-- Add responsive meta tag -->
<meta name="viewport" content="width=device-width, initial-scale=1.0">`,
                    type: 'fix',
                    confidence: 97
                };
            } else if (lang === 'css') {
                mockSuggestion = {
                    content: `/* Add responsive design */
@media (max-width: 768px) {
  .container {
    flex-direction: column;
  }
}`,
                    type: 'optimization',
                    confidence: 89
                };
            } else if (lang === 'python') {
                mockSuggestion = {
                    content: `# Use a context manager for file operations
with open('filename.txt', 'r') as file:
    content = file.read()`,
                    type: 'optimization',
                    confidence: 95
                };
            }

            setSuggestion(mockSuggestion);
            setIsLoading(false);
            setIsTyping(true);

            // Simulate typing effect
            setTimeout(() => {
                setIsTyping(false);
                setIsVisible(true);
            }, 500);

            // Increment the suggestions count
            setSuggestionsCount(prev => prev + 1);
        }, 1500);
    };

    // Detect code patterns and trigger suggestions
    useEffect(() => {
        if (code && code.length > 50) {
            // Only suggest after user has written some code
            const shouldSuggest = Math.random() > 0.7; // Random suggestion trigger

            if (shouldSuggest && !isVisible && !isLoading && !isTyping) {
                generateSuggestion(code, language);
            }
        }
    }, [code, language, isVisible, isLoading, isTyping]);

    const handleAccept = () => {
        if (suggestion) {
            onAcceptSuggestion(suggestion.content);
            setIsVisible(false);
        }
    };

    const handleReject = () => {
        setIsVisible(false);
    };

    const getSuggestionIcon = (type: string) => {
        switch (type) {
            case 'completion':
                return <FiZap className="w-4 h-4" />;
            case 'optimization':
                return <FiCpu className="w-4 h-4" />;
            case 'fix':
                return <FiCheck className="w-4 h-4" />;
            case 'doc':
                return <FiZap className="w-4 h-4" />;
            default:
                return <FiZap className="w-4 h-4" />;
        }
    };

    const getSuggestionTitle = (type: string) => {
        switch (type) {
            case 'completion':
                return 'Code Completion';
            case 'optimization':
                return 'Performance Optimization';
            case 'fix':
                return 'Code Fix';
            case 'doc':
                return 'Documentation';
            default:
                return 'AI Suggestion';
        }
    };

    const getSuggestionColor = (type: string) => {
        switch (type) {
            case 'completion':
                return 'from-editor-accent to-editor-accent-2';
            case 'optimization':
                return 'from-blue-500 to-cyan-400';
            case 'fix':
                return 'from-green-500 to-emerald-400';
            case 'doc':
                return 'from-yellow-500 to-amber-400';
            default:
                return 'from-editor-accent to-editor-accent-2';
        }
    };

    return (
        <>
            {/* Progress indicator for new suggestion */}
            <AnimatePresence>
                {isLoading && (
                    <motion.div
                        className="absolute bottom-28 right-16 flex items-center px-3 py-1.5 bg-editor-sidebar rounded-full border border-editor-border shadow-lg"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                    >
                        <div className="w-3 h-3 rounded-full bg-editor-accent animate-pulse mr-2" />
                        <span className="text-xs text-editor-text">
                            AI Processing{loadingProgress < 100 ? '...' : ' Complete'}
                        </span>
                        {loadingProgress < 100 && (
                            <div className="ml-2 w-16 h-1 bg-editor-border rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-gradient-to-r from-editor-accent to-editor-accent-2"
                                    style={{ width: `${loadingProgress}%` }}
                                />
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Suggestion panel */}
            <AnimatePresence>
                {isVisible && suggestion && (
                    <motion.div
                        className="absolute bottom-16 right-10 w-80 bg-editor-sidebar border border-editor-border rounded-lg shadow-xl overflow-hidden z-10"
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                    >
                        <div className={`flex justify-between items-center bg-gradient-to-r ${getSuggestionColor(suggestion.type)} px-3 py-2`}>
                            <div className="flex items-center">
                                {getSuggestionIcon(suggestion.type)}
                                <span className="ml-2 text-xs font-semibold text-white">{getSuggestionTitle(suggestion.type)}</span>
                            </div>
                            <div className="flex items-center">
                                <span className="text-[10px] text-white mr-2 font-medium bg-black bg-opacity-30 px-1.5 py-0.5 rounded-full">
                                    {suggestion.confidence}% match
                                </span>
                                <button
                                    className="p-1 rounded-full hover:bg-white hover:bg-opacity-20 transition-colors"
                                    onClick={handleReject}
                                >
                                    <FiX className="w-3.5 h-3.5 text-white" />
                                </button>
                            </div>
                        </div>

                        <div className="p-3">
                            <pre className="bg-editor-bg p-2 rounded text-xs overflow-x-auto text-editor-text font-mono">
                                {suggestion.content}
                            </pre>

                            <div className="flex justify-between mt-3">
                                <button
                                    className="flex items-center px-3 py-1.5 text-xs bg-gradient-to-r from-editor-accent to-editor-accent-2 hover:opacity-90 rounded-md text-white font-medium transition-all hover:shadow-glow"
                                    onClick={handleAccept}
                                >
                                    <FiThumbsUp className="w-3 h-3 mr-1.5" />
                                    Apply
                                </button>
                                <button
                                    className="flex items-center px-3 py-1.5 text-xs bg-editor-border hover:bg-opacity-70 rounded-md text-editor-text transition-colors"
                                    onClick={handleReject}
                                >
                                    <FiThumbsDown className="w-3 h-3 mr-1.5" />
                                    Ignore
                                </button>
                            </div>

                            <div className="mt-3 pt-2 border-t border-editor-border">
                                <div className="flex justify-between items-center">
                                    <span className="text-[10px] text-editor-text-dim">Suggestion #{suggestionsCount}</span>
                                    <button className="text-[10px] text-editor-accent hover:underline">Learn how this works</button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}