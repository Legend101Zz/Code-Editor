import React, { useState } from 'react';
import { FiChevronDown } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

interface ThemeSelectorProps {
    theme: string;
    setTheme: (theme: string) => void;
    themes: string[];
}

export default function ThemeSelector({ theme, setTheme, themes }: ThemeSelectorProps) {
    const [isOpen, setIsOpen] = useState(false);

    // Format theme name for display
    const formatThemeName = (name: string) => {
        return name
            .split('-')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    };

    // Theme color preview
    const getThemeColor = (themeName: string) => {
        switch (themeName) {
            case 'vs-dark':
                return '#1e1e1e';
            case 'light':
                return '#ffffff';
            case 'hc-black':
                return '#000000';
            case 'monokai':
                return '#272822';
            case 'github':
                return '#f6f8fa';
            case 'solarized-dark':
                return '#002b36';
            case 'nord':
                return '#2e3440';
            default:
                return '#1e1e1e';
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
                <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: getThemeColor(theme) }}
                />
                <span>{formatThemeName(theme)}</span>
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
                        {themes.map((themeName) => (
                            <motion.div
                                key={themeName}
                                className={`flex items-center px-3 py-1 text-xs cursor-pointer ${theme === themeName ? 'bg-[#04395e] text-white' : 'hover:bg-gray-700'
                                    }`}
                                onClick={() => {
                                    setTheme(themeName);
                                    setIsOpen(false);
                                }}
                                whileHover={{ backgroundColor: theme === themeName ? '#04395e' : '#3c3c3c' }}
                            >
                                <div
                                    className="w-2 h-2 rounded-full mr-2"
                                    style={{ backgroundColor: getThemeColor(themeName) }}
                                />
                                {formatThemeName(themeName)}
                            </motion.div>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}