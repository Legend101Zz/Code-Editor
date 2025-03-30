import React, { useState } from 'react';
import { FiChevronRight, FiFolder, FiPlus, FiTrash2 } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

interface FileItem {
    id: string;
    name: string;
    type: 'file' | 'folder';
    children?: FileItem[];
}

export default function Explorer() {
    const [expanded, setExpanded] = useState<Record<string, boolean>>({
        'folder-1': true,
        'folder-2': false,
    });

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const [files, setFiles] = useState<FileItem[]>([
        {
            id: 'folder-1',
            name: 'src',
            type: 'folder',
            children: [
                { id: 'file-1', name: 'App.tsx', type: 'file' },
                { id: 'file-2', name: 'index.css', type: 'file' },
                { id: 'file-3', name: 'main.tsx', type: 'file' },
            ],
        },
        {
            id: 'folder-2',
            name: 'public',
            type: 'folder',
            children: [
                { id: 'file-4', name: 'index.html', type: 'file' },
                { id: 'file-5', name: 'favicon.ico', type: 'file' },
            ],
        },
        { id: 'file-6', name: 'package.json', type: 'file' },
        { id: 'file-7', name: 'tsconfig.json', type: 'file' },
        { id: 'file-8', name: 'README.md', type: 'file' },
    ]);

    const toggleFolder = (id: string) => {
        setExpanded((prev) => ({
            ...prev,
            [id]: !prev[id],
        }));
    };

    const getFileIcon = (filename: string) => {
        const extension = filename.split('.').pop();

        switch (extension) {
            case 'js':
                return '📄';
            case 'jsx':
                return '⚛️';
            case 'ts':
                return '🔷';
            case 'tsx':
                return '🔶';
            case 'css':
                return '🎨';
            case 'html':
                return '🌐';
            case 'json':
                return '📋';
            case 'md':
                return '📝';
            case 'ico':
                return '🖼️';
            default:
                return '📄';
        }
    };

    // Rendering a file or folder item recursively
    const renderItem = (item: FileItem) => {
        const isExpanded = expanded[item.id];

        return (
            <div key={item.id} className="select-none">
                <div
                    className="flex items-center px-2 py-1 hover:bg-[#2a2d2e] rounded cursor-pointer group"
                    onClick={() => item.type === 'folder' ? toggleFolder(item.id) : null}
                >
                    {item.type === 'folder' ? (
                        <>
                            <motion.div
                                initial={{ rotate: 0 }}
                                animate={{ rotate: isExpanded ? 90 : 0 }}
                                transition={{ duration: 0.2 }}
                            >
                                <FiChevronRight className="w-3 h-3 mr-1 text-gray-400" />
                            </motion.div>
                            <FiFolder className={`w-4 h-4 mr-1 ${isExpanded ? 'text-blue-400' : 'text-yellow-400'}`} />
                        </>
                    ) : (
                        <span className="mr-1">{getFileIcon(item.name)}</span>
                    )}
                    <span className="text-sm">{item.name}</span>

                    <div className="ml-auto opacity-0 group-hover:opacity-100 flex space-x-1">
                        {item.type === 'folder' && (
                            <motion.button
                                className="p-0.5 text-gray-400 hover:text-white hover:bg-gray-700 rounded"
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                            >
                                <FiPlus className="w-3 h-3" />
                            </motion.button>
                        )}
                        <motion.button
                            className="p-0.5 text-gray-400 hover:text-white hover:bg-gray-700 rounded"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                        >
                            <FiTrash2 className="w-3 h-3" />
                        </motion.button>
                    </div>
                </div>

                <AnimatePresence>
                    {item.type === 'folder' && isExpanded && item.children && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="ml-4 overflow-hidden"
                        >
                            {item.children.map(renderItem)}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        );
    };

    return (
        <div>
            <div className="p-2 flex justify-between items-center">
                <h3 className="text-xs uppercase font-semibold tracking-wider">Explorer</h3>
                <div className="flex space-x-1">
                    <motion.button
                        className="p-1 text-gray-400 hover:text-white hover:bg-gray-700 rounded"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                    >
                        <FiPlus className="w-3 h-3" />
                    </motion.button>
                </div>
            </div>
            <div className="space-y-1">
                {files.map(renderItem)}
            </div>
        </div>
    );
}