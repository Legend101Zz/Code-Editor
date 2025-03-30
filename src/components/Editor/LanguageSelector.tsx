import React, { useState } from 'react';
import { FiCode, FiChevronDown } from 'react-icons/fi';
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
            default:
                return '📄';
        }
    };

    return (
        <div className="relative">
            <motion.button
                className="flex items-center space-x-1 px-2 py-1 text-xs rounded hover:bg-gray-700"
                onClick={() => setIsOpen(!isOpen)}
                whileHover={{ backgroundColor: '#3c3c3c' }}
                whileTap={{ scale: 0.97 }}
            >
                <FiCode className="w-3 h-3 mr-1" />
                <span>{formatLanguageName(language)}</span>
                <FiChevronDown className="w-3 h-3" />
            </motion.button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="absolute top-full right-0 mt-1 py-1 bg-[#252526] border border-gray-700 rounded shadow-lg z-10 min-w-[150px]"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.15 }}
                    >
                        {languages.map((lang) => (
                            <motion.div
                                key={lang}
                                className={`flex items-center px-3 py-1 text-xs cursor-pointer ${language === lang ? 'bg-[#04395e] text-white' : 'hover:bg-gray-700'
                                    }`}
                                onClick={() => {
                                    setLanguage(lang);
                                    setIsOpen(false);
                                }}
                                whileHover={{ backgroundColor: language === lang ? '#04395e' : '#3c3c3c' }}
                            >
                                <span className="mr-2">{getLanguageIcon(lang)}</span>
                                {formatLanguageName(lang)}
                            </motion.div>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}