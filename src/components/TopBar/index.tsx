import React, { useState } from 'react';
import { FiMenu, FiX, FiTerminal, FiSun, FiMoon, FiSettings, FiUserPlus, FiCode, FiSearch, FiCommand, FiGitBranch } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import MenuBar from './MenuBar';

interface TopBarProps {
    toggleSidebar: () => void;
    toggleTerminal: () => void;
}

export default function TopBar({ toggleSidebar, toggleTerminal }: TopBarProps) {
    const [isDarkMode, setIsDarkMode] = useState(true);
    const [isZenMode, setIsZenMode] = useState(false);
    const [showCommandPalette, setShowCommandPalette] = useState(false);

    return (
        <div className="flex flex-col bg-editor-bg border-b border-editor-border">
            {/* Title bar - like macOS/VS Code */}
            <div className="flex items-center px-3 py-1.5 text-editor-text bg-editor-sidebar">
                <div className="flex space-x-2 mr-3">
                    <div className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-600 cursor-pointer" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-600 cursor-pointer" />
                    <div className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-600 cursor-pointer" />
                </div>

                <div className="flex-1 text-center text-xs font-medium">
                    CodeCraft Editor - Untitled.tsx
                </div>

                <div className="flex space-x-2">
                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-1 text-editor-text-dim hover:text-editor-text"
                        onClick={() => setIsZenMode(!isZenMode)}
                        title={isZenMode ? "Exit Zen Mode" : "Enter Zen Mode"}
                    >
                        {isZenMode ? <FiX className="w-3 h-3" /> : <FiCode className="w-3 h-3" />}
                    </motion.button>
                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-1 text-editor-text-dim hover:text-editor-text"
                        onClick={() => setIsDarkMode(!isDarkMode)}
                        title={isDarkMode ? "Switch to Light Theme" : "Switch to Dark Theme"}
                    >
                        {isDarkMode ? <FiSun className="w-3 h-3" /> : <FiMoon className="w-3 h-3" />}
                    </motion.button>
                </div>
            </div>

            {/* Menu bar */}
            <div className="flex items-center justify-between px-2 py-1 text-editor-text bg-editor-bg">
                <div className="flex items-center">
                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-1 text-editor-text-dim hover:text-editor-text rounded"
                        onClick={toggleSidebar}
                        title="Toggle Sidebar"
                    >
                        <FiMenu className="w-4 h-4" />
                    </motion.button>

                    <MenuBar />
                </div>

                <div className="flex items-center relative">
                    <div className="relative flex items-center mr-3">
                        <button
                            className="flex items-center px-2 py-0.5 text-xs bg-editor-sidebar hover:bg-editor-border rounded text-editor-text-dim"
                            onClick={() => setShowCommandPalette(true)}
                            title="Command Palette (Ctrl+Shift+P)"
                        >
                            <FiCommand className="w-3 h-3 mr-1.5" />
                            <span>Command Palette</span>
                        </button>
                    </div>

                    <div className="relative flex items-center mr-3">
                        <FiGitBranch className="absolute left-2 text-editor-text-dim w-3 h-3" />
                        <select className="bg-editor-sidebar border border-editor-border rounded text-xs pl-7 pr-3 py-1 text-editor-text focus:outline-none focus:border-editor-accent appearance-none">
                            <option>main</option>
                            <option>develop</option>
                            <option>feature/new-ui</option>
                        </select>
                    </div>

                    <div className="relative flex items-center">
                        <FiSearch className="absolute left-2 text-editor-text-dim w-3 h-3" />
                        <input
                            type="text"
                            placeholder="Search..."
                            className="bg-editor-sidebar border border-editor-border rounded text-xs pl-7 pr-3 py-1 w-36 focus:outline-none focus:border-editor-accent focus:w-48 transition-all"
                        />
                    </div>

                    <div className="flex space-x-1 ml-3">
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-1 text-editor-text-dim hover:text-editor-text rounded"
                            onClick={toggleTerminal}
                            title="Toggle Terminal"
                        >
                            <FiTerminal className="w-4 h-4" />
                        </motion.button>

                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-1 text-editor-text-dim hover:text-editor-text rounded"
                            title="Settings"
                        >
                            <FiSettings className="w-4 h-4" />
                        </motion.button>

                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="relative p-1 text-editor-text-dim hover:text-editor-text rounded"
                            title="Account"
                        >
                            <FiUserPlus className="w-4 h-4" />
                            <div className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-editor-accent"></div>
                        </motion.button>
                    </div>
                </div>
            </div>

            {/* Command Palette */}
            <AnimatePresence>
                {showCommandPalette && (
                    <motion.div
                        className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-start justify-center pt-32"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setShowCommandPalette(false)}
                    >
                        <motion.div
                            className="bg-editor-sidebar border border-editor-border rounded-lg shadow-xl w-full max-w-xl overflow-hidden"
                            initial={{ y: -50, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -50, opacity: 0 }}
                            transition={{ type: "spring", damping: 25 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="p-2 border-b border-editor-border">
                                <input
                                    autoFocus
                                    type="text"
                                    placeholder="Type a command or search..."
                                    className="w-full bg-editor-bg border border-editor-border rounded px-3 py-2 text-editor-text placeholder:text-editor-text-dim focus:outline-none focus:border-editor-accent"
                                />
                            </div>

                            <div className="max-h-96 overflow-y-auto">
                                <div className="py-1">
                                    <div className="px-3 py-1 text-xs text-editor-text-dim">Commands</div>

                                    {[
                                        { icon: FiSettings, name: "Preferences: Open Settings" },
                                        { icon: FiTerminal, name: "View: Toggle Terminal" },
                                        { icon: FiGitBranch, name: "Git: Checkout to..." },
                                        { icon: FiCode, name: "Format Document" },
                                        { icon: FiSun, name: "Preferences: Color Theme" },
                                    ].map((command, index) => (
                                        <div
                                            key={index}
                                            className="px-3 py-2 hover:bg-editor-border flex items-center cursor-pointer"
                                        >
                                            <command.icon className="w-4 h-4 text-editor-text-dim mr-3" />
                                            <span className="text-sm text-editor-text">{command.name}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}