import React, { useState } from 'react';
import { FiChevronRight, FiChevronDown, FiFolder, FiFile, FiPlus, FiTrash2, FiMoreVertical, FiCopy, FiEdit, FiDownload } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import { FileNode } from '../../data/sampleCode';

interface ExplorerProps {
    files: FileNode[];
}

export default function Explorer({ files }: ExplorerProps) {
    const [expanded, setExpanded] = useState<Record<string, boolean>>({
        'folder-1': true,
        'folder-2': true,
    });

    const [contextMenu, setContextMenu] = useState<{
        visible: boolean;
        x: number;
        y: number;
        item: FileNode | null;
    }>({
        visible: false,
        x: 0,
        y: 0,
        item: null,
    });

    const toggleFolder = (id: string) => {
        setExpanded((prev) => ({
            ...prev,
            [id]: !prev[id],
        }));
    };

    const handleContextMenu = (e: React.MouseEvent, item: FileNode) => {
        e.preventDefault();
        setContextMenu({
            visible: true,
            x: e.clientX,
            y: e.clientY,
            item,
        });
    };

    const closeContextMenu = () => {
        setContextMenu({
            visible: false,
            x: 0,
            y: 0,
            item: null,
        });
    };

    const getFileIcon = (filename: string) => {
        const extension = filename.split('.').pop()?.toLowerCase();

        switch (extension) {
            case 'js':
                return '🟨';
            case 'jsx':
                return '⚛️';
            case 'ts':
                return '🔷';
            case 'tsx':
                return '🔶';
            case 'css':
                return '🎨';
            case 'scss':
            case 'sass':
                return '💅';
            case 'html':
                return '🌐';
            case 'json':
                return '📋';
            case 'md':
                return '📝';
            case 'py':
                return '🐍';
            case 'java':
                return '☕';
            case 'c':
            case 'cpp':
            case 'h':
                return '⚙️';
            case 'php':
                return '🐘';
            case 'rb':
                return '💎';
            case 'go':
                return '🚀';
            case 'rs':
                return '🦀';
            case 'sh':
            case 'bash':
                return '📜';
            case 'svg':
            case 'png':
            case 'jpg':
            case 'jpeg':
            case 'gif':
            case 'ico':
                return '🖼️';
            default:
                return '📄';
        }
    };

    // Rendering a file or folder item recursively
    const renderItem = (item: FileNode) => {
        const isExpanded = expanded[item.id];
        const isFolder = item.type === 'folder';

        return (
            <div key={item.id} className="select-none">
                <div
                    className={`flex items-center px-2 py-1.5 hover:bg-editor-sidebar rounded cursor-pointer group text-editor-text-dim hover:text-editor-text relative ${contextMenu.item?.id === item.id ? 'bg-editor-sidebar text-editor-text' : ''
                        }`}
                    onClick={() => isFolder ? toggleFolder(item.id) : null}
                    onContextMenu={(e) => handleContextMenu(e, item)}
                >
                    {isFolder ? (
                        <>
                            <motion.div
                                initial={{ rotate: 0 }}
                                animate={{ rotate: isExpanded ? 90 : 0 }}
                                transition={{ duration: 0.15 }}
                                className="mr-1 text-editor-text-dim"
                            >
                                <FiChevronRight className="w-3.5 h-3.5" />
                            </motion.div>
                            <FiFolder className={`w-4 h-4 mr-1.5 ${isExpanded ? 'text-editor-accent' : 'text-yellow-400'}`} />
                        </>
                    ) : (
                        <span className="ml-4.5 mr-1.5">{getFileIcon(item.name)}</span>
                    )}
                    <span className="text-sm">{item.name}</span>

                    <div className="absolute right-1 opacity-0 group-hover:opacity-100 flex space-x-1 bg-editor-sidebar px-1 rounded">
                        {isFolder ? (
                            <motion.button
                                className="p-0.5 text-editor-text-dim hover:text-editor-text hover:bg-editor-border rounded"
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                title="New File"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    // Add new file action
                                }}
                            >
                                <FiPlus className="w-3 h-3" />
                            </motion.button>
                        ) : null}
                        <motion.button
                            className="p-0.5 text-editor-text-dim hover:text-editor-text hover:bg-editor-border rounded"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            title="More Options"
                            onClick={(e) => {
                                e.stopPropagation();
                                handleContextMenu(e, item);
                            }}
                        >
                            <FiMoreVertical className="w-3 h-3" />
                        </motion.button>
                    </div>
                </div>

                <AnimatePresence>
                    {isFolder && isExpanded && item.children && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.15 }}
                            className="ml-3 overflow-hidden border-l border-editor-border"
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
                <h3 className="text-xs uppercase font-semibold tracking-wider text-editor-text">Explorer</h3>
                <div className="flex space-x-1">
                    <motion.button
                        className="p-1 text-editor-text-dim hover:text-editor-text hover:bg-editor-sidebar rounded"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        title="New File"
                    >
                        <FiPlus className="w-3.5 h-3.5" />
                    </motion.button>
                </div>
            </div>

            <div className="space-y-0.5">
                {files.map(renderItem)}
            </div>

            {/* Context Menu */}
            {contextMenu.visible && (
                <div
                    className="fixed inset-0 z-50"
                    onClick={closeContextMenu}
                >
                    <div
                        className="absolute bg-editor-sidebar border border-editor-border rounded-md shadow-lg py-1 z-50 min-w-[160px]"
                        style={{
                            top: `${contextMenu.y}px`,
                            left: `${contextMenu.x}px`,
                        }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="text-[10px] text-editor-text-dim px-3 py-1 border-b border-editor-border">
                            {contextMenu.item?.name}
                        </div>

                        <button className="w-full text-left px-3 py-1.5 text-xs hover:bg-editor-border flex items-center text-editor-text">
                            <FiEdit className="w-3.5 h-3.5 mr-2 text-editor-text-dim" />
                            Rename
                        </button>

                        <button className="w-full text-left px-3 py-1.5 text-xs hover:bg-editor-border flex items-center text-editor-text">
                            <FiCopy className="w-3.5 h-3.5 mr-2 text-editor-text-dim" />
                            Duplicate
                        </button>

                        <button className="w-full text-left px-3 py-1.5 text-xs hover:bg-editor-border flex items-center text-editor-text">
                            <FiDownload className="w-3.5 h-3.5 mr-2 text-editor-text-dim" />
                            Download
                        </button>

                        <div className="border-t border-editor-border my-1"></div>

                        <button className="w-full text-left px-3 py-1.5 text-xs hover:bg-editor-border flex items-center text-red-500">
                            <FiTrash2 className="w-3.5 h-3.5 mr-2" />
                            Delete
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}