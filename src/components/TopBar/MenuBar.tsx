// eslint-disable-next-line @typescript-eslint/ban-ts-comment
//@ts-nocheck
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface MenuItem {
    label: string;
    shortcut?: string;
    action?: () => void;
    submenu?: MenuItem[];
}

export default function MenuBar() {
    const [activeMenu, setActiveMenu] = useState<string | null>(null);

    const menuItems: MenuItem[] = [
        {
            label: 'File',
            submenu: [
                { label: 'New File', shortcut: 'Ctrl+N' },
                { label: 'Open File...', shortcut: 'Ctrl+O' },
                { label: 'Save', shortcut: 'Ctrl+S' },
                { label: 'Save As...', shortcut: 'Ctrl+Shift+S' },
                { label: 'Close Editor', shortcut: 'Ctrl+W' },
            ],
        },
        {
            label: 'Edit',
            submenu: [
                { label: 'Undo', shortcut: 'Ctrl+Z' },
                { label: 'Redo', shortcut: 'Ctrl+Shift+Z' },
                { label: 'Cut', shortcut: 'Ctrl+X' },
                { label: 'Copy', shortcut: 'Ctrl+C' },
                { label: 'Paste', shortcut: 'Ctrl+V' },
                { label: 'Find', shortcut: 'Ctrl+F' },
                { label: 'Replace', shortcut: 'Ctrl+H' },
            ],
        },
        {
            label: 'View',
            submenu: [
                { label: 'Command Palette', shortcut: 'Ctrl+Shift+P' },
                { label: 'Toggle Sidebar', shortcut: 'Ctrl+B' },
                { label: 'Toggle Terminal', shortcut: 'Ctrl+`' },
                { label: 'Zoom In', shortcut: 'Ctrl+=' },
                { label: 'Zoom Out', shortcut: 'Ctrl+-' },
            ],
        },
        {
            label: 'Run',
            submenu: [
                { label: 'Start Debugging', shortcut: 'F5' },
                { label: 'Run Without Debugging', shortcut: 'Ctrl+F5' },
                { label: 'Stop Debugging', shortcut: 'Shift+F5' },
                { label: 'Toggle Breakpoint', shortcut: 'F9' },
            ],
        },
        {
            label: 'AI',
            submenu: [
                { label: 'Generate Code', shortcut: 'Ctrl+Shift+G' },
                { label: 'Explain Selection', shortcut: 'Ctrl+Shift+E' },
                { label: 'Optimize Code', shortcut: 'Ctrl+Shift+O' },
                { label: 'Find Bugs', shortcut: 'Ctrl+Shift+B' },
            ],
        },
    ];

    const handleMenuClick = (label: string) => {
        setActiveMenu(activeMenu === label ? null : label);
    };

    const handleMenuItemClick = (item: MenuItem) => {
        if (item.action) {
            item.action();
        }
        setActiveMenu(null);
    };

    return (
        <div className="flex items-center space-x-1 ml-2 relative">
            {menuItems.map((menuItem) => (
                <div key={menuItem.label} className="relative">
                    <motion.button
                        className={`px-2 py-1 text-xs rounded ${activeMenu === menuItem.label
                            ? 'bg-editor-sidebar text-editor-text'
                            : 'text-editor-text-dim hover:text-editor-text hover:bg-editor-sidebar'
                            }`}
                        onClick={() => handleMenuClick(menuItem.label)}
                        whileHover={{ backgroundColor: activeMenu === menuItem.label ? '#1c1c24' : '#1c1c2480' }}
                    >
                        {menuItem.label}
                    </motion.button>

                    <AnimatePresence>
                        {activeMenu === menuItem.label && menuItem.submenu && (
                            <motion.div
                                className="absolute left-0 top-full mt-1 bg-editor-sidebar border border-editor-border shadow-lg rounded-md py-1 w-64 z-50"
                                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                                transition={{ duration: 0.15 }}
                            >
                                {menuItem.submenu.map((subItem) => (
                                    <div
                                        key={subItem.label}
                                        className="px-4 py-1.5 hover:bg-editor-border flex justify-between items-center cursor-pointer group"
                                        onClick={() => handleMenuItemClick(subItem)}
                                    >
                                        <span className="text-xs text-editor-text group-hover:text-editor-accent">{subItem.label}</span>
                                        {subItem.shortcut && (
                                            <span className="text-xs text-editor-text-dim bg-editor-bg px-1.5 py-0.5 rounded ml-3 group-hover:bg-editor-border">{subItem.shortcut}</span>
                                        )}
                                    </div>
                                ))}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            ))}
        </div>
    );
}