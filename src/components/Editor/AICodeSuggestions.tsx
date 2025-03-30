import React, { useState, useEffect } from 'react';
import { FiZap, FiThumbsUp, FiThumbsDown, FiX } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

interface AICodeSuggestionsProps {
    code: string;
    language: string;
    onAcceptSuggestion: (suggestion: string) => void;
}

export default function AICodeSuggestions({
    code,
    language,
    onAcceptSuggestion
}: AICodeSuggestionsProps) {
    const [isVisible, setIsVisible] = useState(false);
    const [suggestion, setSuggestion] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    // Mock AI code suggestions
    const generateSuggestion = (currentCode: string, lang: string) => {
        setIsLoading(true);

        // Simulate API call
        setTimeout(() => {
            let mockSuggestion = '';

            if (lang === 'javascript' || lang === 'typescript') {
                if (currentCode.includes('function') && !currentCode.includes('return')) {
                    mockSuggestion = `// Add a return statement
return result;`;
                } else if (currentCode.includes('useState')) {
                    mockSuggestion = `// Add an effect hook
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
}, []);`;
                } else {
                    mockSuggestion = `// Consider adding error handling
try {
  // Your existing code
} catch (error) {
  console.error('An error occurred:', error);
}`;
                }
            } else if (lang === 'html') {
                mockSuggestion = `<!-- Add responsive meta tag -->
<meta name="viewport" content="width=device-width, initial-scale=1.0">`;
            } else if (lang === 'css') {
                mockSuggestion = `/* Add responsive design */
@media (max-width: 768px) {
  .container {
    flex-direction: column;
  }
}`;
            }

            setSuggestion(mockSuggestion);
            setIsLoading(false);
            setIsVisible(true);
        }, 1500);
    };

    // Detect code patterns and trigger suggestions
    useEffect(() => {
        if (code && code.length > 50) {
            // Only suggest after user has written some code
            const shouldSuggest = Math.random() > 0.7; // Random suggestion trigger

            if (shouldSuggest) {
                generateSuggestion(code, language);
            }
        }
    }, [code, language]);

    const handleAccept = () => {
        onAcceptSuggestion(suggestion);
        setIsVisible(false);
    };

    const handleReject = () => {
        setIsVisible(false);
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    className="absolute bottom-16 right-4 w-72 bg-[#252526] border border-gray-700 rounded shadow-lg overflow-hidden z-10"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    transition={{ duration: 0.2 }}
                >
                    <div className="flex justify-between items-center bg-[#007acc] px-3 py-2">
                        <div className="flex items-center">
                            <FiZap className="w-4 h-4 mr-2" />
                            <span className="text-xs font-semibold">AI Suggestion</span>
                        </div>
                        <button
                            className="p-1 rounded hover:bg-blue-600"
                            onClick={handleReject}
                        >
                            <FiX className="w-3 h-3" />
                        </button>
                    </div>

                    <div className="p-3">
                        {isLoading ? (
                            <div className="flex items-center justify-center py-4">
                                <div className="w-4 h-4 border-2 border-gray-600 border-t-blue-400 rounded-full animate-spin"></div>
                                <span className="ml-2 text-xs">Generating suggestion...</span>
                            </div>
                        ) : (
                            <>
                                <pre className="bg-[#1e1e1e] p-2 rounded text-xs overflow-x-auto">
                                    {suggestion}
                                </pre>

                                <div className="flex justify-between mt-3">
                                    <button
                                        className="flex items-center px-2 py-1 text-xs bg-blue-600 hover:bg-blue-700 rounded text-white"
                                        onClick={handleAccept}
                                    >
                                        <FiThumbsUp className="w-3 h-3 mr-1" />
                                        Apply
                                    </button>
                                    <button
                                        className="flex items-center px-2 py-1 text-xs bg-gray-700 hover:bg-gray-600 rounded"
                                        onClick={handleReject}
                                    >
                                        <FiThumbsDown className="w-3 h-3 mr-1" />
                                        Ignore
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}