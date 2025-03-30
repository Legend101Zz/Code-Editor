import React from 'react';
import { FiX, FiPlus } from 'react-icons/fi';
import { motion } from 'framer-motion';

interface Tab {
    id: string;
    name: string;
    language: string;
    content: string;
}

interface EditorTabsProps {
    tabs: Tab[];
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
    // Get file icon based on extension
    const getFileIcon = (filename: string) => {
        const extension = filename.split('.').pop();

        switch (extension) {
            case 'js':
                return '📄 ';
            case 'jsx':
                return '⚛️ ';
            case 'ts':
                return '🔷 ';
            case 'tsx':
                return '🔶 ';
            case 'css':
                return '🎨 ';
            case 'html':
                return '🌐 ';
            case 'json':
                return '📋 ';
            default:
                return '📄 ';
        }
    };

    return (
        <div className="flex items-center overflow-x-auto scrollbar-hide">
            {tabs.map((tab) => (
                <motion.div
                    key={tab.id}
                    className={`flex items-center px-3 py-1 text-sm cursor-pointer border-r border-gray-800 max-w-[200px] min-w-[100px] ${activeTab === tab.id
                            ? 'bg-[#1e1e1e] text-white'
                            : 'bg-[#2d2d2d] text-gray-400 hover:bg-[#333333]'
                        }`}
                    onClick={() => onTabChange(tab.id)}
                    whileHover={{ backgroundColor: activeTab === tab.id ? '#1e1e1e' : '#333333' }}
                    whileTap={{ scale: 0.98 }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.2 }}
                >
                    <span className="truncate flex-1">
                        {getFileIcon(tab.name)}{tab.name}
                    </span>
                    <button
                        className="ml-1 p-0.5 rounded-sm opacity-60 hover:opacity-100 hover:bg-gray-700"
                        onClick={(e) => {
                            e.stopPropagation();
                            onTabClose(tab.id);
                        }}
                    >
                        <FiX className="w-3 h-3" />
                    </button>
                </motion.div>
            ))}

            <motion.button
                className="p-1 mx-1 text-gray-400 hover:text-white hover:bg-gray-700 rounded"
                onClick={onTabAdd}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                title="New Tab (Ctrl+N)"
            >
                <FiPlus className="w-3 h-3" />
            </motion.button>
        </div>
    );
}