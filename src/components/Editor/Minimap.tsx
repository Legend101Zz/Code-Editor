import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiActivity, FiUsers, FiClock, FiGitBranch } from 'react-icons/fi';
import { Collaborator } from '../../data/sampleCode';

interface MinimapProps {
    code: string;
    height: number;
    onNavigate: (lineNumber: number) => void;
    cursors?: {
        userId: string;
        userName: string;
        color: string;
        position: {
            lineNumber: number;
            column: number;
        };
    }[];
    collaborators: Collaborator[];
}

interface Activity {
    user: string;
    color: string;
    avatar: string;
    action: string;
    file: string;
    time: Date;
}

export default function Minimap({
    code,
    height,
    onNavigate,
    cursors = [],
    collaborators
}: MinimapProps) {
    const [activeSection, setActiveSection] = useState<'minimap' | 'activity' | 'history'>('minimap');
    const [isCollaborationEnabled, setIsCollaborationEnabled] = useState<boolean>(true);
    const [activeLinePercentage, setActiveLinePercentage] = useState<number>(0);
    const [activities, setActivities] = useState<Activity[]>([]);

    const lines = code.split('\n');
    const totalLines = lines.length;

    // Calculate line heights
    const lineHeight = Math.max(1, Math.min(2, Math.floor(height / totalLines)));
    const visibleHeight = height - 10; // Adjust for padding

    // Generate activity history
    useEffect(() => {
        const sampleActions = [
            'modified',
            'created',
            'deleted',
            'renamed',
            'commented on'
        ];

        const sampleFiles = [
            'App.tsx',
            'index.html',
            'styles.css',
            'api.ts',
            'README.md',
            'utils.ts'
        ];

        const generateActivities = () => {
            const now = new Date();
            return collaborators.map(collab => {
                const actionIndex = Math.floor(Math.random() * sampleActions.length);
                const fileIndex = Math.floor(Math.random() * sampleFiles.length);
                const minutesAgo = Math.floor(Math.random() * 60);

                return {
                    user: collab.name,
                    color: collab.color,
                    avatar: collab.avatar,
                    action: sampleActions[actionIndex],
                    file: sampleFiles[fileIndex],
                    time: new Date(now.getTime() - minutesAgo * 60 * 1000)
                };
            });
        };

        setActivities(generateActivities());

        // Update activities periodically
        const interval = setInterval(() => {
            const newActivity = {
                user: collaborators[Math.floor(Math.random() * collaborators.length)].name,
                color: collaborators[Math.floor(Math.random() * collaborators.length)].color,
                avatar: collaborators[Math.floor(Math.random() * collaborators.length)].avatar,
                action: sampleActions[Math.floor(Math.random() * sampleActions.length)],
                file: sampleFiles[Math.floor(Math.random() * sampleFiles.length)],
                time: new Date()
            };

            setActivities(prev => [newActivity, ...prev.slice(0, 9)]);
        }, 15000);

        return () => clearInterval(interval);
    }, [collaborators]);

    // Simulate active line updates
    useEffect(() => {
        const scrollInterval = setInterval(() => {
            setActiveLinePercentage(prev => (prev + 0.005) % 1);
        }, 500);

        return () => clearInterval(scrollInterval);
    }, []);

    // Handle minimap click
    const handleMinimapClick = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const offsetY = e.clientY - rect.top;
        const percentage = offsetY / rect.height;
        const lineNumber = Math.floor(percentage * totalLines) + 1;

        onNavigate(lineNumber);
    };

    // Format relative time
    const getRelativeTime = (date: Date) => {
        const now = new Date();
        const diffMs = now.getTime() - date.getTime();
        const diffSec = Math.floor(diffMs / 1000);
        const diffMin = Math.floor(diffSec / 60);

        if (diffSec < 60) return 'just now';
        return `${diffMin}m ago`;
    };

    return (
        <div className="h-full flex flex-col bg-editor-sidebar">
            {/* Tabs */}
            <div className="flex border-b border-editor-border">
                <button
                    className={`flex-1 py-2 text-xs font-medium transition-colors duration-200 ${activeSection === 'minimap'
                        ? 'text-editor-accent border-b-2 border-editor-accent'
                        : 'text-editor-text-dim hover:text-editor-text'
                        }`}
                    onClick={() => setActiveSection('minimap')}
                >
                    <FiActivity className="w-3.5 h-3.5 mx-auto" />
                </button>
                <button
                    className={`flex-1 py-2 text-xs font-medium transition-colors duration-200 ${activeSection === 'activity'
                        ? 'text-editor-accent border-b-2 border-editor-accent'
                        : 'text-editor-text-dim hover:text-editor-text'
                        }`}
                    onClick={() => setActiveSection('activity')}
                >
                    <FiUsers className="w-3.5 h-3.5 mx-auto" />
                </button>
                <button
                    className={`flex-1 py-2 text-xs font-medium transition-colors duration-200 ${activeSection === 'history'
                        ? 'text-editor-accent border-b-2 border-editor-accent'
                        : 'text-editor-text-dim hover:text-editor-text'
                        }`}
                    onClick={() => setActiveSection('history')}
                >
                    <FiClock className="w-3.5 h-3.5 mx-auto" />
                </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-hidden">
                <AnimatePresence mode="wait">
                    {activeSection === 'minimap' && (
                        <motion.div
                            key="minimap"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="h-full relative"
                        >
                            {/* Toggle collaboration button */}
                            <motion.button
                                className={`absolute top-2 right-2 w-4 h-4 rounded-full z-10 flex items-center justify-center ${isCollaborationEnabled
                                    ? 'bg-gradient-to-r from-editor-accent to-editor-accent-2'
                                    : 'bg-gray-600'
                                    }`}
                                whileHover={{ scale: 1.2 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => setIsCollaborationEnabled(!isCollaborationEnabled)}
                                title={isCollaborationEnabled ? 'Disable collaboration' : 'Enable collaboration'}
                            >
                                <div className={`w-1.5 h-1.5 rounded-full bg-white ${isCollaborationEnabled ? 'opacity-100' : 'opacity-70'}`}></div>
                            </motion.button>

                            {/* Code minimap */}
                            <div
                                className="w-full h-full py-5 px-2 cursor-pointer"
                                onClick={handleMinimapClick}
                            >
                                {lines.map((line, index) => {
                                    // Calculate content length (max 100%)
                                    const contentLength = Math.min(1, line.length / 80);
                                    const lineColor = line.trim().startsWith('//') || line.trim().startsWith('/*')
                                        ? '#6b7280'  // Comment color
                                        : line.includes('function') || line.includes('class') || line.includes('const') || line.includes('let') || line.includes('var')
                                            ? '#a855f7'  // Keywords
                                            : line.includes('import') || line.includes('export')
                                                ? '#ec4899'  // Import/export
                                                : line.includes('return')
                                                    ? '#3b82f6'  // Return statements
                                                    : '#94a3b8';  // Default

                                    return (
                                        <div
                                            key={index}
                                            className="w-full"
                                            style={{
                                                height: `${lineHeight}px`,
                                                marginBottom: '1px'
                                            }}
                                        >
                                            <div
                                                className="h-full rounded-sm opacity-70"
                                                style={{
                                                    width: `${contentLength * 100}%`,
                                                    backgroundColor: lineColor,
                                                    minWidth: line.trim() ? '2px' : '0'
                                                }}
                                            />
                                        </div>
                                    );
                                })}

                                {/* Active line indicator */}
                                <div
                                    className="absolute w-full h-6 border border-white border-opacity-40 pointer-events-none left-0"
                                    style={{
                                        top: `${activeLinePercentage * visibleHeight + 5}px`
                                    }}
                                />

                                {/* Collaborator positions */}
                                {isCollaborationEnabled && cursors.map((cursor) => {
                                    const position = (cursor.position.lineNumber / totalLines) * visibleHeight + 5;

                                    return (
                                        <motion.div
                                            key={cursor.userId}
                                            className="absolute left-0 flex items-center"
                                            style={{ top: `${position}px` }}
                                            initial={{ x: -20, opacity: 0 }}
                                            animate={{ x: 0, opacity: 1 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            <div
                                                className="w-2 h-2 rounded-full animate-pulse"
                                                style={{ backgroundColor: cursor.color }}
                                            />
                                            <div className="ml-1 text-[8px] bg-gray-800 px-1 rounded"
                                                style={{ color: cursor.color }}
                                            >
                                                {cursor.userName}
                                            </div>
                                        </motion.div>
                                    );
                                })}
                            </div>
                        </motion.div>
                    )}

                    {activeSection === 'activity' && (
                        <motion.div
                            key="activity"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="h-full overflow-y-auto p-2"
                        >
                            <div className="text-xs font-semibold mb-3 text-editor-text">Active Users</div>

                            <div className="space-y-3 mb-6">
                                {collaborators.map((collab) => (
                                    <div key={collab.id} className="flex items-center">
                                        <div className="relative">
                                            <img
                                                src={collab.avatar}
                                                alt={collab.name}
                                                className="w-6 h-6 rounded-full object-cover"
                                            />
                                            <div
                                                className={`absolute bottom-0 right-0 w-2 h-2 rounded-full border border-editor-sidebar ${collab.isActive ? 'bg-green-500' : 'bg-gray-500'
                                                    }`}
                                            ></div>
                                        </div>
                                        <div className="ml-2">
                                            <div className="text-xs font-medium text-editor-text">{collab.name}</div>
                                            <div className="text-[10px] text-editor-text-dim">
                                                {collab.isActive
                                                    ? 'Currently active'
                                                    : `Last seen ${collab.lastSeen
                                                        ? getRelativeTime(collab.lastSeen)
                                                        : 'unknown'}`
                                                }
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="text-xs font-semibold mb-3 text-editor-text">Recent Activity</div>

                            <div className="space-y-3">
                                {activities.slice(0, 5).map((activity, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                        className="flex items-start"
                                    >
                                        <img
                                            src={activity.avatar}
                                            alt={activity.user}
                                            className="w-5 h-5 rounded-full object-cover mt-0.5"
                                        />
                                        <div className="ml-2">
                                            <div className="text-xs">
                                                <span className="font-medium" style={{ color: activity.color }}>{activity.user}</span>
                                                <span className="text-editor-text-dim"> {activity.action} </span>
                                                <span className="text-editor-text font-medium">{activity.file}</span>
                                            </div>
                                            <div className="text-[10px] text-editor-text-dim">
                                                {getRelativeTime(activity.time)}
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {activeSection === 'history' && (
                        <motion.div
                            key="history"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="h-full overflow-y-auto p-2"
                        >
                            <div className="text-xs font-semibold mb-3 text-editor-text flex items-center">
                                <FiGitBranch className="mr-1" />
                                <span>Commit History</span>
                            </div>

                            <div className="space-y-3">
                                {[...Array(7)].map((_, index) => {
                                    const randomUser = collaborators[Math.floor(Math.random() * collaborators.length)];
                                    const minutesAgo = 5 + index * 15 + Math.floor(Math.random() * 10);
                                    const commitMessages = [
                                        "Update component styles",
                                        "Fix bug in login flow",
                                        "Add new API endpoints",
                                        "Refactor state management",
                                        "Update dependencies",
                                        "Optimize performance",
                                        "Add documentation"
                                    ];

                                    return (
                                        <div key={index} className="border-l-2 pl-3 py-1 border-editor-border relative">
                                            <div
                                                className="absolute w-3 h-3 rounded-full bg-editor-sidebar border-2 border-editor-accent left-[-7px] top-2"
                                            ></div>
                                            <div className="text-xs font-medium text-editor-text">{commitMessages[index]}</div>
                                            <div className="flex items-center mt-1">
                                                <img
                                                    src={randomUser.avatar}
                                                    alt={randomUser.name}
                                                    className="w-4 h-4 rounded-full object-cover mr-1"
                                                />
                                                <span className="text-[10px] mr-1" style={{ color: randomUser.color }}>
                                                    {randomUser.name}
                                                </span>
                                                <span className="text-[10px] text-editor-text-dim">
                                                    {minutesAgo} minutes ago
                                                </span>
                                            </div>
                                            <div className="flex items-center mt-1 text-[10px] text-editor-text-dim">
                                                <code className="bg-editor-bg px-1 py-0.5 rounded font-mono">
                                                    {`${[...Array(7)].map(() => Math.random().toString(16).substring(2, 4)).join('')}`}
                                                </code>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}