import React, { useState } from 'react';
import { FiMenu, FiX, FiTerminal, FiSun, FiMoon, FiSettings, FiUserPlus, FiCode, FiSearch } from 'react-icons/fi';
import { motion, } from 'framer-motion';
import MenuBar from './MenuBar';

interface TopbarProps {
    toggleSidebar: () => void;
    toggleTerminal: () => void;
}

export default function Topbar({ toggleSidebar, toggleTerminal }: TopbarProps) {
    const [isDarkMode, setIsDarkMode] = useState(true);
    const [isZenMode, setIsZenMode] = useState(false);

    return (
        <div className="flex flex-col bg-[#333333] border-b border-gray-800">
            {/* Title bar - like macOS/VS Code */}
            <div className="flex items-center px-3 py-1.5 text-gray-300 bg-[#3c3c3c]">
                <div className="flex space-x-2 mr-3">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>

                <div className="flex-1 text-center text-xs font-medium">
                    CodeCraft Editor - Untitled.tsx
                </div>

                <div className="flex space-x-2">
                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-1 text-gray-400 hover:text-white"
                        onClick={() => setIsZenMode(!isZenMode)}
                    >
                        {isZenMode ? <FiX className="w-3 h-3" /> : <FiCode className="w-3 h-3" />}
                    </motion.button>
                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-1 text-gray-400 hover:text-white"
                        onClick={() => setIsDarkMode(!isDarkMode)}
                    >
                        {isDarkMode ? <FiSun className="w-3 h-3" /> : <FiMoon className="w-3 h-3" />}
                    </motion.button>
                </div>
            </div>

            {/* Menu bar */}
            <div className="flex items-center justify-between px-2 py-1 text-gray-300">
                <div className="flex items-center">
                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-1 text-gray-400 hover:text-white rounded"
                        onClick={toggleSidebar}
                        title="Toggle Sidebar"
                    >
                        <FiMenu className="w-4 h-4" />
                    </motion.button>

                    <MenuBar />
                </div>

                <div className="flex items-center relative">
                    <div className="relative flex items-center">
                        <FiSearch className="absolute left-2 text-gray-500 w-3 h-3" />
                        <input
                            type="text"
                            placeholder="Search..."
                            className="bg-[#252526] border border-gray-700 rounded text-xs pl-7 pr-3 py-1 w-48 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                        />
                    </div>

                    <div className="flex space-x-1 ml-3">
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-1 text-gray-400 hover:text-white rounded"
                            onClick={toggleTerminal}
                            title="Toggle Terminal"
                        >
                            <FiTerminal className="w-4 h-4" />
                        </motion.button>

                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-1 text-gray-400 hover:text-white rounded"
                            title="Settings"
                        >
                            <FiSettings className="w-4 h-4" />
                        </motion.button>

                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-1 text-gray-400 hover:text-white rounded"
                            title="Account"
                        >
                            <FiUserPlus className="w-4 h-4" />
                        </motion.button>
                    </div>
                </div>
            </div>
        </div>
    );
}