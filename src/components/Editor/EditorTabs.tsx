import React from 'react';
import { FiX, FiPlus } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { CodeFile } from '../../data/sampleCode';

interface EditorTabsProps {
    tabs: CodeFile[];
    activeTab: string;
    onTabChange: (id: string) => void;
    onTabClose: (id: string) => void;
    onTabAdd: () => void;
}

export default function EditorTabs({
    tabs,
    activeTab,
    onTabChange,
    onTabClose,
    onTabAdd
}: EditorTabsProps) {
    // Format relative time for last modified
    const getRelativeTime = (date: Date) => {
        const now = new Date();
        const diffMs = now.getTime() - date.getTime();
        const diffSec = Math.floor(diffMs / 1000);
        const diffMin = Math.floor(diffSec / 60);
        const diffHour = Math.floor(diffMin / 60);
        const diffDay = Math.floor(diffHour / 24);

        if (diffSec < 60) return 'just now';
        if (diffMin < 60) return `${diffMin}m ago`;
        if (diffHour < 24) return `${diffHour}h ago`;
        return `${diffDay}d ago`;
    };

    // Get file icon based on extension
    const getFileIcon = (filename: string) => {
        const extension = filename.split('.').pop()?.toLowerCase();

        switch (extension) {
            case 'js':
                return '🟨'; // Yellow square for JavaScript
            case 'jsx':
                return '⚛️'; // Atom for React
            case 'ts':
                return '🔷'; // Blue diamond for TypeScript
            case 'tsx':
                return '🔶'; // Orange diamond for TSX
            case 'css':
                return '🎨'; // Artist palette for CSS
            case 'scss':
            case 'sass':
                return '💅'; // Nail polish for Sass/SCSS
            case 'html':
                return '🌐'; // Globe for HTML
            case 'json':
                return '📋'; // Clipboard for JSON
            case 'md':
                return '📝'; // Memo for Markdown
            case 'py':
                return '🐍'; // Snake for Python
            case 'java':
                return '☕'; // Coffee for Java
            case 'c':
            case 'cpp':
            case 'h':
                return '⚙️'; // Gear for C/C++
            case 'php':
                return '🐘'; // Elephant for PHP
            case 'rb':
                return '💎'; // Gem for Ruby
            case 'go':
                return '🚀'; // Rocket for Go
            case 'rs':
                return '🦀'; // Crab for Rust
            default:
                return '📄'; // Document for unknown
        }
    };

    // Get language color
    const getLanguageColor = (language: string) => {
        switch (language) {
            case 'javascript':
                return 'bg-yellow-500';
            case 'typescript':
                return 'bg-blue-500';
            case 'html':
                return 'bg-orange-500';
            case 'css':
                return 'bg-pink-500';
            case 'python':
                return 'bg-green-500';
            case 'java':
                return 'bg-red-500';
            case 'markdown':
                return 'bg-purple-500';
            case 'json':
                return 'bg-yellow-300';
            default:
                return 'bg-gray-500';
        }
    };

    return (
        <div className="flex items-center overflow-x-auto scrollbar-hide">
            {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                const languageColor = getLanguageColor(tab.language);

                return (
                    <motion.div
                        key={tab.id}
                        className={`relative flex items-center px-3 py-1 text-sm cursor-pointer border-r border-editor-border max-w-[200px] min-w-[120px] group
              ${isActive
                                ? 'bg-editor-bg text-white'
                                : 'bg-editor-sidebar text-gray-400 hover:bg-opacity-70'}`}
                        onClick={() => onTabChange(tab.id)}
                        whileHover={{ backgroundColor: isActive ? 'rgb(20, 20, 25)' : 'rgba(44, 44, 52, 0.7)' }}
                        whileTap={{ scale: 0.98 }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.2 }}
                    >
                        {/* Language color indicator */}
                        <div className={`absolute left-0 top-0 bottom-0 w-0.5 ${languageColor}`}></div>

                        {/* File icon and name */}
                        <div className="truncate flex-1">
                            <span className="mr-1.5">{getFileIcon(tab.name)}</span>
                            <span className="font-medium">{tab.name}</span>
                        </div>

                        {/* Close button */}
                        <button
                            className="ml-1 p-0.5 rounded-full opacity-0 group-hover:opacity-100 hover:bg-gray-700 transition-opacity"
                            onClick={(e) => {
                                e.stopPropagation();
                                onTabClose(tab.id);
                            }}
                        >
                            <FiX className="w-3.5 h-3.5" />
                        </button>

                        {/* Active tab indicator (glowing border) */}
                        {isActive && (
                            <>
                                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-editor-accent to-editor-accent-2"></div>
                                <div className="absolute -bottom-0.5 left-0 right-0 h-0.5 bg-gradient-to-r from-editor-accent to-editor-accent-2 blur-sm"></div>
                            </>
                        )}

                        {/* Last modified tooltip */}
                        <div className="absolute hidden group-hover:block left-0 bottom-full mb-1 px-2 py-1 bg-black bg-opacity-90 text-xs rounded pointer-events-none z-10">
                            Last modified: {getRelativeTime(tab.lastModified)} by {tab.createdBy}
                        </div>
                    </motion.div>
                );
            })}

            {/* New tab button */}
            <motion.button
                className="p-1.5 mx-1 text-gray-400 hover:text-white hover:bg-gray-700 rounded-full"
                onClick={onTabAdd}
                whileHover={{ scale: 1.1, backgroundColor: 'rgba(75, 85, 99, 0.7)' }}
                whileTap={{ scale: 0.9 }}
                title="New Tab (Ctrl+N)"
            >
                <FiPlus className="w-3.5 h-3.5" />
            </motion.button>
        </div>
    );
}