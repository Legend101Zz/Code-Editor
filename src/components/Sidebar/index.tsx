import React, { useState } from 'react';
import { FiFolder, FiSearch, FiGitBranch, FiPackage, FiPlay, FiSettings, FiUserCheck } from 'react-icons/fi';
import { motion } from 'framer-motion';
import Explorer from './Explorer';

export default function Sidebar() {
    const [activeSection, setActiveSection] = useState<string>('explorer');

    const sections = [
        { id: 'explorer', icon: FiFolder, label: 'Explorer' },
        { id: 'search', icon: FiSearch, label: 'Search' },
        { id: 'git', icon: FiGitBranch, label: 'Source Control' },
        { id: 'extensions', icon: FiPackage, label: 'Extensions' },
        { id: 'run', icon: FiPlay, label: 'Run & Debug' },
        { id: 'profiles', icon: FiUserCheck, label: 'Profiles' },
        { id: 'settings', icon: FiSettings, label: 'Settings' },
    ];

    return (
        <div className="flex h-full">
            {/* Left sidebar navigation */}
            <div className="w-12 bg-[#333333] flex flex-col items-center py-2 space-y-4">
                {sections.map((section) => {
                    const Icon = section.icon;
                    return (
                        <motion.div
                            key={section.id}
                            className={`p-2 cursor-pointer relative ${activeSection === section.id
                                    ? 'text-white'
                                    : 'text-gray-400 hover:text-white'
                                }`}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setActiveSection(section.id)}
                            title={section.label}
                        >
                            <Icon className="w-5 h-5" />
                            {activeSection === section.id && (
                                <motion.div
                                    className="absolute left-0 top-0 w-0.5 h-full bg-white"
                                    layoutId="activeSidebarIndicator"
                                />
                            )}
                        </motion.div>
                    );
                })}
            </div>

            {/* Right sidebar content */}
            <div className="flex-1 bg-[#252526] overflow-y-auto">
                {activeSection === 'explorer' && <Explorer />}
                {activeSection === 'search' && (
                    <div className="p-4">
                        <h3 className="text-sm font-semibold mb-2">Search</h3>
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search in files..."
                                className="w-full bg-[#3c3c3c] border border-gray-700 rounded px-3 py-1 text-sm"
                            />
                        </div>
                    </div>
                )}
                {activeSection === 'extensions' && (
                    <div className="p-4">
                        <h3 className="text-sm font-semibold mb-2">Extensions</h3>
                        <div className="space-y-2">
                            <div className="bg-[#2d2d2d] p-2 rounded hover:bg-[#3c3c3c] cursor-pointer">
                                <div className="text-xs font-medium">Prettier - Code formatter</div>
                                <div className="text-gray-400 text-xs">Format code with Prettier</div>
                            </div>
                            <div className="bg-[#2d2d2d] p-2 rounded hover:bg-[#3c3c3c] cursor-pointer">
                                <div className="text-xs font-medium">ESLint</div>
                                <div className="text-gray-400 text-xs">Lint JavaScript/TypeScript code</div>
                            </div>
                            <div className="bg-[#2d2d2d] p-2 rounded hover:bg-[#3c3c3c] cursor-pointer">
                                <div className="text-xs font-medium">GitLens</div>
                                <div className="text-gray-400 text-xs">Git capabilities inside editor</div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}