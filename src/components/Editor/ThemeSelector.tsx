// eslint-disable-next-line @typescript-eslint/ban-ts-comment
//@ts-nocheck
import React, { useState } from 'react';
import { FiChevronDown, FiSun, FiMoon } from 'react-icons/fi';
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
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const getThemeColor = (themeName: string) => {
        switch (themeName) {
            case 'vs-dark':
                return '#1e1e1e';
            case 'quantum-dark':
                return '#141419';
            case 'midnight-purple':
                return '#0f172a';
            case 'neon-future':
                return '#0f1117';
            case 'galaxy-theme':
                return '#0B0F19';
            case 'cyber-punk':
                return '#100C1F';
            default:
                return '#1c1c24';
        }
    };

    // Theme gradient for display
    const getThemeGradient = (themeName: string) => {
        switch (themeName) {
            case 'vs-dark':
                return 'linear-gradient(135deg, #1e1e1e 0%, #2d2d2d 100%)';
            case 'quantum-dark':
                return 'linear-gradient(135deg, #6d28d9 0%, #db2777 100%)';
            case 'midnight-purple':
                return 'linear-gradient(135deg, #4c1d95 0%, #7e22ce 100%)';
            case 'neon-future':
                return 'linear-gradient(135deg, #4f46e5 0%, #db2777 100%)';
            case 'galaxy-theme':
                return 'linear-gradient(135deg, #1e3a8a 0%, #7e22ce 100%)';
            case 'cyber-punk':
                return 'linear-gradient(135deg, #5b21b6 0%, #db2777 100%)';
            default:
                return 'linear-gradient(135deg, #1c1c24 0%, #2d2d2d 100%)';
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
                    {theme.includes('dark') || theme.includes('night') ? (
                        <FiMoon className="w-3 h-3 mr-1 text-editor-accent" />
                    ) : (
                        <FiSun className="w-3 h-3 mr-1 text-yellow-400" />
                    )}
                    <div
                        className="w-2 h-2 rounded-full mr-1.5 border border-white border-opacity-20"
                        style={{ background: getThemeGradient(theme) }}
                    />
                    <span className="text-editor-text">{formatThemeName(theme)}</span>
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
                            Select Theme
                        </div>

                        {themes.map((themeName) => (
                            <motion.div
                                key={themeName}
                                className={`flex items-center px-3 py-2 text-xs cursor-pointer ${theme === themeName ? 'bg-editor-accent bg-opacity-20' : 'hover:bg-editor-border'
                                    }`}
                                onClick={() => {
                                    setTheme(themeName);
                                    setIsOpen(false);
                                }}
                                whileHover={{ backgroundColor: theme === themeName ? 'rgba(168, 85, 247, 0.2)' : 'rgba(45, 45, 61, 0.7)' }}
                            >
                                <div className="flex-1 flex items-center">
                                    <div
                                        className="w-3 h-3 rounded-sm mr-2 border border-white border-opacity-20"
                                        style={{ background: getThemeGradient(themeName) }}
                                    />
                                    <span className={theme === themeName ? 'text-editor-accent font-medium' : 'text-editor-text'}>
                                        {formatThemeName(themeName)}
                                    </span>
                                </div>

                                {theme === themeName && (
                                    <div className="w-1 h-3 bg-editor-accent rounded-full"></div>
                                )}
                            </motion.div>
                        ))}

                        <div className="px-3 py-1.5 mt-1 text-[10px] text-editor-text-dim border-t border-editor-border">
                            <span className="opacity-70">Pro tip: Ctrl+K Ctrl+T to show all themes</span>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}