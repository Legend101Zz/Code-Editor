import React, { useState } from 'react';
import { FiFolder, FiSearch, FiGitBranch, FiPackage, FiPlay, FiSettings, FiCloud, FiUsers, FiZap } from 'react-icons/fi';
import { motion } from 'framer-motion';
import Explorer from './Explorer';
import { projectStructure, collaborators } from '../../data/sampleCode';

type SidebarSection = 'explorer' | 'search' | 'git' | 'extensions' | 'debug' | 'ai' | 'cloud' | 'team' | 'settings';

export default function Sidebar() {
    const [activeSection, setActiveSection] = useState<SidebarSection>('explorer');

    const sections = [
        { id: 'explorer', icon: FiFolder, label: 'Explorer' },
        { id: 'search', icon: FiSearch, label: 'Search' },
        { id: 'git', icon: FiGitBranch, label: 'Source Control' },
        { id: 'extensions', icon: FiPackage, label: 'Extensions' },
        { id: 'debug', icon: FiPlay, label: 'Run & Debug' },
        { id: 'ai', icon: FiZap, label: 'AI Assistant' },
        { id: 'cloud', icon: FiCloud, label: 'Cloud Sync' },
        { id: 'team', icon: FiUsers, label: 'Team' },
        { id: 'settings', icon: FiSettings, label: 'Settings' },
    ];

    return (
        <div className="flex h-full">
            {/* Left sidebar navigation */}
            <div className="w-12 bg-editor-sidebar border-r border-editor-border flex flex-col items-center py-2">
                {sections.map((section) => {
                    const Icon = section.icon;
                    const isActive = activeSection === section.id;

                    return (
                        <motion.div
                            key={section.id}
                            className={`p-2 cursor-pointer relative my-0.5 rounded-md ${isActive
                                    ? 'text-editor-accent'
                                    : 'text-editor-text-dim hover:text-editor-text'
                                }`}
                            whileHover={{ scale: 1.05, backgroundColor: 'rgba(168, 85, 247, 0.1)' }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setActiveSection(section.id as SidebarSection)}
                            title={section.label}
                        >
                            <Icon className="w-5 h-5" />

                            {/* Active indicator */}
                            {isActive && (
                                <motion.div
                                    className="absolute left-0 top-0 bottom-0 w-0.5 bg-editor-accent rounded-full"
                                    layoutId="activeSidebarIndicator"
                                />
                            )}

                            {/* Feature highlight for AI section */}
                            {section.id === 'ai' && (
                                <div className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-editor-accent animate-pulse"></div>
                            )}
                        </motion.div>
                    );
                })}
            </div>

            {/* Right sidebar content */}
            <div className="flex-1 bg-editor-bg overflow-y-auto">
                {activeSection === 'explorer' && (
                    <Explorer files={projectStructure} />
                )}

                {activeSection === 'search' && (
                    <div className="p-3">
                        <h3 className="text-xs font-semibold mb-2 text-editor-text">SEARCH</h3>
                        <div className="mb-3">
                            <input
                                type="text"
                                placeholder="Search in files..."
                                className="w-full bg-editor-sidebar border border-editor-border rounded px-3 py-1.5 text-sm text-editor-text placeholder:text-editor-text-dim focus:outline-none focus:ring-1 focus:ring-editor-accent focus:border-editor-accent"
                            />

                            <div className="flex text-[10px] text-editor-text-dim mt-1.5">
                                <label className="flex items-center mr-3">
                                    <input type="checkbox" className="mr-1 accent-editor-accent" />
                                    Match Case
                                </label>
                                <label className="flex items-center mr-3">
                                    <input type="checkbox" className="mr-1 accent-editor-accent" />
                                    Whole Word
                                </label>
                                <label className="flex items-center">
                                    <input type="checkbox" className="mr-1 accent-editor-accent" />
                                    Use Regex
                                </label>
                            </div>
                        </div>

                        <div className="bg-editor-sidebar rounded p-3">
                            <div className="text-xs text-editor-text-dim mb-2">Recent Searches</div>
                            <div className="space-y-1.5">
                                {['fetchData', 'useEffect', 'theme', 'animation'].map((term) => (
                                    <div key={term} className="flex items-center justify-between text-xs hover:bg-editor-border p-1 rounded cursor-pointer">
                                        <span className="text-editor-text">{term}</span>
                                        <span className="text-editor-text-dim text-[10px]">4 results</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {activeSection === 'git' && (
                    <div className="p-3">
                        <h3 className="text-xs font-semibold mb-2 text-editor-text">SOURCE CONTROL</h3>

                        <div className="mb-3">
                            <input
                                type="text"
                                placeholder="Message (Ctrl+Enter to commit)"
                                className="w-full bg-editor-sidebar border border-editor-border rounded px-3 py-1.5 text-sm text-editor-text placeholder:text-editor-text-dim focus:outline-none focus:ring-1 focus:ring-editor-accent focus:border-editor-accent"
                            />
                        </div>

                        <div className="text-xs text-editor-text-dim mb-1.5">CHANGES</div>
                        <div className="mb-3 space-y-1">
                            {[
                                { file: 'App.tsx', status: 'modified' },
                                { file: 'theme.css', status: 'modified' },
                                { file: 'api.ts', status: 'added' },
                                { file: 'README.md', status: 'modified' }
                            ].map((item) => (
                                <div key={item.file} className="flex items-center justify-between text-xs hover:bg-editor-border p-1.5 rounded cursor-pointer">
                                    <div className="flex items-center">
                                        <span className={`w-1.5 h-1.5 rounded-full mr-2 ${item.status === 'modified' ? 'bg-blue-500' :
                                                item.status === 'added' ? 'bg-green-500' : 'bg-red-500'
                                            }`}></span>
                                        <span className="text-editor-text">{item.file}</span>
                                    </div>
                                    <span className="text-editor-text-dim text-[10px]">{item.status}</span>
                                </div>
                            ))}
                        </div>

                        <div className="flex space-x-2">
                            <button className="px-3 py-1.5 text-xs bg-editor-accent text-white rounded-md hover:bg-opacity-90 transition-colors">
                                Commit
                            </button>
                            <button className="px-3 py-1.5 text-xs bg-editor-sidebar text-editor-text rounded-md hover:bg-editor-border transition-colors">
                                Discard
                            </button>
                        </div>
                    </div>
                )}

                {activeSection === 'extensions' && (
                    <div className="p-3">
                        <h3 className="text-xs font-semibold mb-2 text-editor-text">EXTENSIONS</h3>
                        <div className="mb-3">
                            <input
                                type="text"
                                placeholder="Search extensions..."
                                className="w-full bg-editor-sidebar border border-editor-border rounded px-3 py-1.5 text-sm text-editor-text placeholder:text-editor-text-dim focus:outline-none focus:ring-1 focus:ring-editor-accent focus:border-editor-accent"
                            />
                        </div>

                        <div className="space-y-2.5">
                            <div className="bg-editor-sidebar p-2.5 rounded hover:bg-opacity-70 cursor-pointer border border-editor-border">
                                <div className="flex justify-between items-start">
                                    <div className="text-xs font-medium text-editor-text">Prettier - Code formatter</div>
                                    <div className="bg-editor-accent text-white text-[10px] px-1.5 py-0.5 rounded">Installed</div>
                                </div>
                                <div className="text-editor-text-dim text-[10px] mt-1">Format code with Prettier</div>
                                <div className="flex items-center mt-1.5 text-[10px]">
                                    <span className="flex items-center mr-2">
                                        <span className="text-yellow-500 mr-0.5">★</span> 5.0
                                    </span>
                                    <span className="text-editor-text-dim">2.3M+ downloads</span>
                                </div>
                            </div>

                            <div className="bg-editor-sidebar p-2.5 rounded hover:bg-opacity-70 cursor-pointer border border-editor-border">
                                <div className="text-xs font-medium text-editor-text">ESLint</div>
                                <div className="text-editor-text-dim text-[10px] mt-1">Lint JavaScript/TypeScript code</div>
                                <div className="flex items-center mt-1.5 text-[10px]">
                                    <span className="flex items-center mr-2">
                                        <span className="text-yellow-500 mr-0.5">★</span> 4.8
                                    </span>
                                    <span className="text-editor-text-dim">3.1M+ downloads</span>
                                </div>
                            </div>

                            <div className="bg-editor-sidebar p-2.5 rounded hover:bg-opacity-70 cursor-pointer border border-editor-border">
                                <div className="text-xs font-medium text-editor-text">GitLens</div>
                                <div className="text-editor-text-dim text-[10px] mt-1">Git capabilities inside editor</div>
                                <div className="flex items-center mt-1.5 text-[10px]">
                                    <span className="flex items-center mr-2">
                                        <span className="text-yellow-500 mr-0.5">★</span> 4.9
                                    </span>
                                    <span className="text-editor-text-dim">1.8M+ downloads</span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeSection === 'team' && (
                    <div className="p-3">
                        <h3 className="text-xs font-semibold mb-2 text-editor-text">TEAM</h3>

                        <div className="mb-3 relative">
                            <input
                                type="text"
                                placeholder="Invite team member..."
                                className="w-full bg-editor-sidebar border border-editor-border rounded px-3 py-1.5 text-sm text-editor-text placeholder:text-editor-text-dim focus:outline-none focus:ring-1 focus:ring-editor-accent focus:border-editor-accent"
                            />
                            <button className="absolute right-2 top-1/2 transform -translate-y-1/2 text-editor-accent text-xs">
                                Invite
                            </button>
                        </div>

                        <div className="text-xs text-editor-text-dim mb-1.5">TEAM MEMBERS</div>
                        <div className="space-y-3 mb-4">
                            {collaborators.map((collab) => (
                                <div key={collab.id} className="flex items-center">
                                    <div className="relative">
                                        <img
                                            src={collab.avatar}
                                            alt={collab.name}
                                            className="w-7 h-7 rounded-full object-cover"
                                        />
                                        <div
                                            className={`absolute bottom-0 right-0 w-2 h-2 rounded-full border border-editor-bg ${collab.isActive ? 'bg-green-500' : 'bg-gray-500'
                                                }`}
                                        ></div>
                                    </div>
                                    <div className="ml-2">
                                        <div className="text-xs font-medium text-editor-text">{collab.name}</div>
                                        <div className="text-[10px] text-editor-text-dim">
                                            {collab.isActive
                                                ? 'Currently active'
                                                : `Last seen ${collab.lastSeen
                                                    ? 'recently'
                                                    : 'unknown'}`
                                            }
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="bg-editor-sidebar rounded p-3">
                            <div className="text-xs text-editor-text mb-2">Team Activity</div>
                            <div className="space-y-2">
                                {[
                                    { user: 'David', action: 'committed changes to', target: 'main', time: '5m ago' },
                                    { user: 'Sarah', action: 'opened a pull request', target: '#42', time: '30m ago' },
                                    { user: 'Alex', action: 'commented on', target: 'App.tsx', time: '1h ago' },
                                ].map((activity, index) => (
                                    <div key={index} className="text-[11px] border-l-2 pl-2 py-0.5 border-editor-border">
                                        <span className="font-medium" style={{ color: collaborators.find(c => c.name === activity.user)?.color }}>
                                            {activity.user}
                                        </span>
                                        <span className="text-editor-text-dim"> {activity.action} </span>
                                        <span className="text-editor-text">{activity.target}</span>
                                        <div className="text-[10px] text-editor-text-dim">{activity.time}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {activeSection === 'ai' && (
                    <div className="p-3">
                        <div className="flex justify-between items-center mb-3">
                            <h3 className="text-xs font-semibold text-editor-text">AI ASSISTANT</h3>
                            <div className="bg-editor-accent bg-opacity-20 text-editor-accent text-[10px] px-2 py-0.5 rounded-full">
                                Pro
                            </div>
                        </div>

                        <div className="bg-gradient-to-r from-editor-accent to-editor-accent-2 p-4 rounded-md mb-3 text-white">
                            <div className="text-xs font-medium mb-1">AI Assistant Active</div>
                            <div className="text-[10px] mb-2">Your AI pair programmer is analyzing your code in real-time</div>
                            <div className="flex space-x-2">
                                <div className="flex-1 bg-white bg-opacity-20 rounded p-1.5 text-center text-[10px]">
                                    <div className="font-medium">25</div>
                                    <div className="text-[9px] text-white text-opacity-80">Suggestions</div>
                                </div>
                                <div className="flex-1 bg-white bg-opacity-20 rounded p-1.5 text-center text-[10px]">
                                    <div className="font-medium">12</div>
                                    <div className="text-[9px] text-white text-opacity-80">Fixes</div>
                                </div>
                                <div className="flex-1 bg-white bg-opacity-20 rounded p-1.5 text-center text-[10px]">
                                    <div className="font-medium">8</div>
                                    <div className="text-[9px] text-white text-opacity-80">Optimizations</div>
                                </div>
                            </div>
                        </div>

                        <div className="text-xs text-editor-text-dim mb-1.5">RECENT COMPLETIONS</div>
                        <div className="space-y-2">
                            {[
                                { file: 'App.tsx', suggestion: 'Added useEffect hook for data fetching' },
                                { file: 'api.ts', suggestion: 'Improved error handling in API calls' },
                                { file: 'theme.css', suggestion: 'Added responsive media queries' },
                            ].map((item, index) => (
                                <div
                                    key={index}
                                    className="bg-editor-sidebar text-xs p-2 rounded hover:bg-opacity-70 cursor-pointer"
                                >
                                    <div className="flex items-center justify-between">
                                        <span className="text-editor-text font-medium">{item.file}</span>
                                        <span className="text-[10px] text-editor-text-dim">3m ago</span>
                                    </div>
                                    <div className="text-[10px] text-editor-text-dim mt-0.5">{item.suggestion}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}