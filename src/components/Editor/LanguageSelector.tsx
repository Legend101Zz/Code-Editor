import React, { useState } from 'react';
import { FiChevronDown } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

interface LanguageSelectorProps {
    language: string;
    setLanguage: (language: string) => void;
    languages: string[];
}

export default function LanguageSelector({
    language,
    setLanguage,
    languages
}: LanguageSelectorProps) {
    const [isOpen, setIsOpen] = useState(false);

    // Format language name for display
    const formatLanguageName = (name: string) => {
        switch (name) {
            case 'javascript':
                return 'JavaScript';
            case 'typescript':
                return 'TypeScript';
            case 'html':
                return 'HTML';
            case 'css':
                return 'CSS';
            case 'json':
                return 'JSON';
            case 'python':
                return 'Python';
            case 'cpp':
                return 'C++';
            case 'java':
                return 'Java';
            case 'markdown':
                return 'Markdown';
            default:
                return name.charAt(0).toUpperCase() + name.slice(1);
        }
    };

    // Language icon
    const getLanguageIcon = (lang: string) => {
        switch (lang) {
            case 'javascript':
                return '🟨';
            case 'typescript':
                return '🔷';
            case 'html':
                return '🌐';
            case 'css':
                return '🎨';
            case 'json':
                return '📋';
            case 'python':
                return '🐍';
            case 'cpp':
                return '⚙️';
            case 'java':
                return '☕';
            case 'markdown':
                return '📝';
            default:
                return '📄';
        }
    };

    // Language color
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const getLanguageColor = (lang: string) => {
        switch (lang) {
            case 'javascript':
                return '#f7df1e';  // Yellow
            case 'typescript':
                return '#3178c6';  // Blue
            case 'html':
                return '#e34c26';  // Orange/Red
            case 'css':
                return '#264de4';  // Blue
            case 'json':
                return '#f69a1b';  // Gold
            case 'python':
                return '#3776ab';  // Blue
            case 'cpp':
                return '#00599c';  // Dark Blue
            case 'java':
                return '#b07219';  // Brown
            case 'markdown':
                return '#a855f7';  // Purple
            default:
                return '#cccccc';  // Light grey
        }
    };

    return (
        <div className="relative z-20">
            <motion.button
                className="flex items-center space-x-1 px-2 py-1 text-xs rounded-md bg-editor-sidebar border border-editor-border hover:border-editor-accent"
                onClick={() => setIsOpen(!isOpen)}
                whileHover={{ backgroundColor: 'rgba(44, 44, 52, 0.7)' }}
                whileTap={{ scale: 0.97 }}
            >
                <div className="flex items-center">
                    <div className="mr-1.5">
                        {getLanguageIcon(language)}
                    </div>
                    <span className="text-editor-text">{formatLanguageName(language)}</span>
                </div>
                <FiChevronDown className={`w-3 h-3 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
            </motion.button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="absolute top-full right-0 mt-1 py-1 bg-editor-sidebar border border-editor-border rounded-md shadow-lg z-10 min-w-[180px] backdrop-blur-sm"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.15 }}
                    >
                        <div className="px-3 py-1.5 text-[10px] uppercase tracking-wider text-editor-text-dim border-b border-editor-border">
                            Select Language
                        </div>

                        {languages.map((lang) => (
                            <motion.div
                                key={lang}
                                className={`flex items-center px-3 py-2 text-xs cursor-pointer ${language === lang ? 'bg-editor-accent bg-opacity-20' : 'hover:bg-editor-border'
                                    }`}
                                onClick={() => {
                                    setLanguage(lang);
                                    setIsOpen(false);
                                }}
                                whileHover={{ backgroundColor: language === lang ? 'rgba(168, 85, 247, 0.2)' : 'rgba(45, 45, 61, 0.7)' }}
                            >
                                <div className="flex-1 flex items-center">
                                    <div className="w-6 text-center mr-2">
                                        {getLanguageIcon(lang)}
                                    </div>
                                    <span className={language === lang ? 'text-editor-accent font-medium' : 'text-editor-text'}>
                                        {formatLanguageName(lang)}
                                    </span>
                                </div>

                                {language === lang && (
                                    <div className="w-1 h-3 bg-editor-accent rounded-full"></div>
                                )}
                            </motion.div>
                        ))}

                        <div className="flex items-center justify-between mt-1 px-3 py-1.5 text-[10px] text-editor-text-dim border-t border-editor-border">
                            <span className="opacity-70">Auto-detect</span>
                            <div className="w-8 h-3 bg-editor-border rounded-full flex items-center">
                                <div className="w-3 h-3 rounded-full bg-editor-accent ml-5 shadow-sm"></div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}