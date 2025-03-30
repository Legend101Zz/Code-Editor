/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
//@ts-nocheck
'use client';

import React, { useState, useEffect, useRef } from 'react';
import Editor, { Monaco } from '@monaco-editor/react';
import { FiSave, FiZap, FiX, FiUsers, FiGitBranch, FiTerminal } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import EditorTabs from './EditorTabs';
import ThemeSelector from './ThemeSelector';
import LanguageSelector from './LanguageSelector';
import AICodeSuggestions from './AICodeSuggestions';
import Minimap from './Minimap';
import ErrorAnalyzer from './ErrorAnalyzer';
import { useHotkeys } from 'react-hotkeys-hook';
import { sampleFiles, collaborators, CodeFile } from '../../data/sampleCode';

const themes = ['vs-dark', 'quantum-dark', 'midnight-purple', 'neon-future', 'galaxy-theme', 'cyber-punk'];
const languages = ['javascript', 'typescript', 'html', 'css', 'json', 'python', 'java', 'markdown'];

interface Cursor {
    userId: string;
    userName: string;
    color: string;
    position: {
        lineNumber: number;
        column: number;
    };
    selection?: {
        startLineNumber: number;
        startColumn: number;
        endLineNumber: number;
        endColumn: number;
    };
    timestamp: Date;
}

export default function CodeEditor() {
    // State for file tabs and content
    const [tabs, setTabs] = useState<CodeFile[]>(sampleFiles.slice(0, 3));
    const [activeTab, setActiveTab] = useState<string>(sampleFiles[0].id);

    // State for editor configuration
    const [theme, setTheme] = useState<string>('quantum-dark');
    const [language, setLanguage] = useState<string>('typescript');
    const [editorOptions,] = useState({
        fontSize: 14,
        lineNumbers: 'on',
        minimap: { enabled: false },
        scrollBeyondLastLine: false,
        wordWrap: 'on',
        renderLineHighlight: 'all',
        cursorBlinking: 'smooth',
        cursorSmoothCaretAnimation: true,
        smoothScrolling: true,
        autoIndent: 'advanced',
        formatOnPaste: true,
        formatOnType: true
    });

    // State for UI panels
    const [showErrorPanel, setShowErrorPanel] = useState<boolean>(false);
    const [showActivityPanel, setShowActivityPanel] = useState<boolean>(true);
    const [showTerminal, setShowTerminal] = useState<boolean>(false);

    // Editor and Monaco instances
    const [editorInstance, setEditorInstance] = useState<any>(null);
    const [monacoInstance, setMonacoInstance] = useState<Monaco | null>(null);

    // State for collaboration features
    const [cursors, setCursors] = useState<Cursor[]>([]);
    const cursorUpdateInterval = useRef<NodeJS.Timeout | null>(null);

    // Status information
    const [statusInfo, setStatusInfo] = useState({
        line: 1,
        column: 1,
        selectionLength: 0,
        totalLines: 0,
        fileSize: '0 KB',
        collaborators: collaborators.filter(c => c.isActive).length
    });

    // Get current active tab file
    const currentTab = tabs.find(tab => tab.id === activeTab);

    // Define custom themes for Monaco Editor
    const defineCustomThemes = (monaco: Monaco) => {
        monaco.editor.defineTheme('quantum-dark', {
            base: 'vs-dark',
            inherit: true,
            rules: [
                { token: 'comment', foreground: '6b7280' },
                { token: 'keyword', foreground: 'a855f7' },
                { token: 'string', foreground: 'ec4899' },
                { token: 'function', foreground: '3b82f6' },
                { token: 'number', foreground: 'f59e0b' },
                { token: 'type', foreground: '10b981' },
            ],
            colors: {
                'editor.foreground': '#e2e8f0',
                'editor.background': '#141419',
                'editor.lineHighlightBackground': '#1c1c24',
                'editorLineNumber.foreground': '#6b7280',
                'editorLineNumber.activeForeground': '#a855f7',
                'editor.selectionBackground': '#a855f733',
                'editorCursor.foreground': '#ec4899',
                'editor.inactiveSelectionBackground': '#3b82f622',
            }
        });

        monaco.editor.defineTheme('midnight-purple', {
            base: 'vs-dark',
            inherit: true,
            rules: [
                { token: 'comment', foreground: '6b7280' },
                { token: 'keyword', foreground: 'c084fc' },
                { token: 'string', foreground: 'f472b6' },
                { token: 'function', foreground: '60a5fa' },
                { token: 'number', foreground: 'fbbf24' },
                { token: 'type', foreground: '34d399' },
            ],
            colors: {
                'editor.foreground': '#f1f5f9',
                'editor.background': '#0f172a',
                'editor.lineHighlightBackground': '#1e293b',
                'editorLineNumber.foreground': '#64748b',
                'editorLineNumber.activeForeground': '#c084fc',
                'editor.selectionBackground': '#c084fc33',
                'editorCursor.foreground': '#f472b6',
            }
        });

        monaco.editor.defineTheme('neon-future', {
            base: 'vs-dark',
            inherit: true,
            rules: [
                { token: 'comment', foreground: '64748b' },
                { token: 'keyword', foreground: 'f0abfc' },
                { token: 'string', foreground: 'fb7185' },
                { token: 'function', foreground: '93c5fd' },
                { token: 'number', foreground: 'fcd34d' },
                { token: 'type', foreground: '6ee7b7' },
            ],
            colors: {
                'editor.foreground': '#f1f5f9',
                'editor.background': '#0f1117',
                'editor.lineHighlightBackground': '#18181f',
                'editorLineNumber.foreground': '#475569',
                'editorLineNumber.activeForeground': '#f0abfc',
                'editor.selectionBackground': '#f0abfc33',
                'editorCursor.foreground': '#fb7185',
            }
        });
    };

    // Handle editor mount
    const handleEditorDidMount = (editor: any, monaco: Monaco) => {
        setEditorInstance(editor);
        setMonacoInstance(monaco);

        // Define custom themes
        defineCustomThemes(monaco);
        monaco.editor.setTheme(theme);

        // Add editor actions
        editor.addAction({
            id: 'save-file',
            label: 'Save File',
            keybindings: [monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyS],
            run: () => handleSave()
        });

        editor.addAction({
            id: 'toggle-error-panel',
            label: 'Toggle Error Panel',
            keybindings: [monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyL],
            run: () => setShowErrorPanel(!showErrorPanel)
        });

        editor.addAction({
            id: 'toggle-activity-panel',
            label: 'Toggle Activity Panel',
            keybindings: [monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyU],
            run: () => setShowActivityPanel(!showActivityPanel)
        });

        // Update editor status info
        updateEditorInfo(editor);
        editor.onDidChangeCursorPosition(() => {
            updateEditorInfo(editor);
        });

        editor.onDidChangeModelContent(() => {
            updateEditorInfo(editor);
        });
    };

    // Update editor status information
    const updateEditorInfo = (editor: any) => {
        if (!editor) return;

        const position = editor.getPosition();
        const selection = editor.getSelection();
        const model = editor.getModel();

        if (!position || !model) return;

        const totalLines = model.getLineCount();
        const lineContent = model.getLineContent(position.lineNumber);
        const fileSize = new Blob([model.getValue()]).size;
        const fileSizeKb = (fileSize / 1024).toFixed(1);

        let selectionLength = 0;
        if (selection && selection.startLineNumber !== selection.endLineNumber ||
            selection.startColumn !== selection.endColumn) {
            selectionLength = model.getValueInRange(selection).length;
        }

        setStatusInfo({
            line: position.lineNumber,
            column: position.column,
            selectionLength,
            totalLines,
            fileSize: `${fileSizeKb} KB`,
            collaborators: collaborators.filter(c => c.isActive).length
        });
    };

    // Handle code change
    const handleCodeChange = (value: string | undefined) => {
        if (!value) return;

        setTabs(tabs.map(tab => {
            if (tab.id === activeTab) {
                return { ...tab, content: value, lastModified: new Date() };
            }
            return tab;
        }));
    };

    // Navigate to a specific line in the editor
    const navigateToLine = (lineNumber: number) => {
        if (editorInstance) {
            editorInstance.revealLineInCenter(lineNumber);
            editorInstance.setPosition({ lineNumber, column: 1 });
            editorInstance.focus();
        }
    };

    // Handle applying AI suggestion
    const handleApplySuggestion = (suggestion: string) => {
        if (editorInstance) {
            const position = editorInstance.getPosition();
            const selection = editorInstance.getSelection();

            // If there's a selection, replace it
            if (selection.startLineNumber !== selection.endLineNumber ||
                selection.startColumn !== selection.endColumn) {
                editorInstance.executeEdits('ai-suggestion', [{
                    range: selection,
                    text: suggestion,
                }]);
            } else {
                // Otherwise, insert at current position
                editorInstance.executeEdits('ai-suggestion', [{
                    range: {
                        startLineNumber: position.lineNumber,
                        startColumn: position.column,
                        endLineNumber: position.lineNumber,
                        endColumn: position.column,
                    },
                    text: suggestion,
                }]);
            }
        }
    };

    // Add new tab
    const addNewTab = () => {
        // Find an available sample file that's not already open
        const openTabIds = tabs.map(tab => tab.id);
        const availableFile = sampleFiles.find(file => !openTabIds.includes(file.id));

        if (availableFile) {
            setTabs([...tabs, availableFile]);
            setActiveTab(availableFile.id);
        } else {
            // If all sample files are open, create a new file
            const newId = `new-file-${Date.now()}`;
            const newFile: CodeFile = {
                id: newId,
                name: 'Untitled.ts',
                language: 'typescript',
                content: '// Start coding here...',
                lastModified: new Date(),
                createdBy: 'You'
            };

            setTabs([...tabs, newFile]);
            setActiveTab(newId);
        }
    };

    // Close tab
    const closeTab = (id: string) => {
        if (tabs.length === 1) return;

        const newTabs = tabs.filter(tab => tab.id !== id);
        setTabs(newTabs);

        if (activeTab === id) {
            setActiveTab(newTabs[0].id);
        }
    };

    // Handle save
    const handleSave = () => {
        if (!currentTab) return;

        // Show save notification
        const notification = document.createElement('div');
        notification.className = 'fixed bottom-4 right-4 bg-editor-accent text-white px-4 py-2 rounded-md shadow-lg z-50 flex items-center';
        notification.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
        <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
      </svg>
      ${currentTab.name} saved successfully
    `;

        document.body.appendChild(notification);

        // Remove notification after 3 seconds
        setTimeout(() => {
            notification.classList.add('opacity-0');
            notification.style.transition = 'opacity 0.5s ease';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 500);
        }, 3000);
    };

    // Set up simulated collaboration cursor updates
    useEffect(() => {
        if (!editorInstance || !currentTab) return;

        // Initialize cursors
        const activeCursors = collaborators
            .filter(collab => collab.isActive)
            .map(collab => {
                const randomLine = Math.floor(Math.random() * statusInfo.totalLines) + 1;
                const randomColumn = Math.floor(Math.random() * 30) + 1;

                return {
                    userId: collab.id,
                    userName: collab.name,
                    color: collab.color,
                    position: {
                        lineNumber: randomLine,
                        column: randomColumn
                    },
                    timestamp: new Date()
                };
            });

        setCursors(activeCursors);

        // Update cursor positions periodically
        cursorUpdateInterval.current = setInterval(() => {
            setCursors(prevCursors =>
                prevCursors.map(cursor => {
                    // Randomly move cursor
                    const lineChange = Math.random() > 0.7 ? Math.floor(Math.random() * 5) - 2 : 0;
                    const columnChange = Math.random() > 0.5 ? Math.floor(Math.random() * 10) - 5 : 0;

                    // Ensure position stays within bounds
                    const newLine = Math.max(1, Math.min(statusInfo.totalLines, cursor.position.lineNumber + lineChange));
                    const newColumn = Math.max(1, cursor.position.column + columnChange);

                    // Create selection sometimes
                    const hasSelection = Math.random() > 0.7;
                    const selection = hasSelection ? {
                        startLineNumber: newLine,
                        startColumn: newColumn,
                        endLineNumber: newLine,
                        endColumn: newColumn + Math.floor(Math.random() * 20) + 1
                    } : undefined;

                    return {
                        ...cursor,
                        position: {
                            lineNumber: newLine,
                            column: newColumn
                        },
                        selection,
                        timestamp: new Date()
                    };
                })
            );
        }, 2000);

        return () => {
            if (cursorUpdateInterval.current) {
                clearInterval(cursorUpdateInterval.current);
            }
        };
    }, [editorInstance, currentTab, statusInfo.totalLines]);

    // Apply theme change
    useEffect(() => {
        if (monacoInstance) {
            monacoInstance.editor.setTheme(theme);
        }
    }, [theme, monacoInstance]);

    // Update editor language when tab changes
    useEffect(() => {
        if (currentTab) {
            setLanguage(currentTab.language);
        }
    }, [activeTab, currentTab]);

    // Keyboard shortcuts
    useHotkeys('ctrl+n', (e) => {
        e.preventDefault();
        addNewTab();
    });

    useHotkeys('ctrl+w', (e) => {
        e.preventDefault();
        closeTab(activeTab);
    });

    useHotkeys('ctrl+`', (e) => {
        e.preventDefault();
        setShowTerminal(!showTerminal);
    });

    // Render collaborator cursors/selections in the editor
    useEffect(() => {
        if (!editorInstance || !monacoInstance) return;

        // Clear previous cursors/selections
        const decorations = editorInstance.getModel()?.getAllDecorations() || [];
        const oldDecorationIds = decorations
            .filter((d: any) =>
                d.options.className?.includes('collaborator-cursor') ||
                d.options.className?.includes('collaborator-selection'))
            .map((d: any) => d.id);

        editorInstance.removeDecorations(oldDecorationIds);

        // Add new cursor/selection decorations
        const newDecorations: any[] = [];

        cursors.forEach(cursor => {
            // Add cursor
            newDecorations.push({
                range: new monacoInstance.Range(
                    cursor.position.lineNumber,
                    cursor.position.column,
                    cursor.position.lineNumber,
                    cursor.position.column + 1
                ),
                options: {
                    className: `collaborator-cursor`,
                    hoverMessage: { value: `${cursor.userName} is here` },
                    beforeContentClassName: 'before:absolute before:h-5 before:w-[2px] before:bg-[' + cursor.color + ']'
                }
            });

            // Add label
            newDecorations.push({
                range: new monacoInstance.Range(
                    cursor.position.lineNumber,
                    cursor.position.column,
                    cursor.position.lineNumber,
                    cursor.position.column
                ),
                options: {
                    afterContentClassName: 'after:absolute after:text-xs after:px-1 after:rounded after:top-[-16px] after:left-0 after:content-[' + cursor.userName + '] after:bg-[' + cursor.color + '] after:text-white'
                }
            });

            // Add selection if exists
            if (cursor.selection) {
                newDecorations.push({
                    range: new monacoInstance.Range(
                        cursor.selection.startLineNumber,
                        cursor.selection.startColumn,
                        cursor.selection.endLineNumber,
                        cursor.selection.endColumn
                    ),
                    options: {
                        className: `collaborator-selection`,
                        inlineClassName: 'bg-[' + cursor.color + '33]',
                    }
                });
            }
        });

        editorInstance.deltaDecorations([], newDecorations);
    }, [editorInstance, monacoInstance, cursors]);

    return (
        <div className="flex flex-col h-full bg-editor-bg overflow-hidden">
            {/* Editor toolbar */}
            <div className="flex items-center justify-between p-1 bg-editor-sidebar border-b border-editor-border">
                <EditorTabs
                    tabs={tabs}
                    activeTab={activeTab}
                    onTabChange={setActiveTab}
                    onTabClose={closeTab}
                    onTabAdd={addNewTab}
                />

                <div className="flex space-x-2">
                    <ThemeSelector theme={theme} setTheme={setTheme} themes={themes} />
                    <LanguageSelector language={language} setLanguage={setLanguage} languages={languages} />

                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="p-1 rounded hover:bg-gray-700 text-editor-text-dim hover:text-editor-text"
                        onClick={handleSave}
                        title="Save (Ctrl+S)"
                    >
                        <FiSave className="w-4 h-4" />
                    </motion.button>

                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className={`p-1 rounded hover:bg-gray-700 ${showErrorPanel ? 'text-editor-accent' : 'text-editor-text-dim hover:text-editor-text'}`}
                        onClick={() => setShowErrorPanel(!showErrorPanel)}
                        title="Toggle Error Panel (Ctrl+L)"
                    >
                        <FiZap className="w-4 h-4" />
                    </motion.button>

                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className={`p-1 rounded hover:bg-gray-700 ${showActivityPanel ? 'text-editor-accent-2' : 'text-editor-text-dim hover:text-editor-text'}`}
                        onClick={() => setShowActivityPanel(!showActivityPanel)}
                        title="Toggle Activity Panel (Ctrl+U)"
                    >
                        <FiUsers className="w-4 h-4" />
                    </motion.button>

                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className={`p-1 rounded hover:bg-gray-700 ${showTerminal ? 'text-editor-accent' : 'text-editor-text-dim hover:text-editor-text'}`}
                        onClick={() => setShowTerminal(!showTerminal)}
                        title="Toggle Terminal (Ctrl+`)"
                    >
                        <FiTerminal className="w-4 h-4" />
                    </motion.button>
                </div>
            </div>

            {/* Editor content */}
            <div className="flex-1 flex overflow-hidden relative">
                {/* Main editor area */}
                <div className="flex-1 relative overflow-hidden">
                    <Editor
                        height="100%"
                        defaultLanguage={language}
                        language={language}
                        theme={theme}
                        value={currentTab?.content}
                        onChange={handleCodeChange}
                        onMount={handleEditorDidMount}
                        options={editorOptions}
                        className="editor-container"
                    />

                    {/* AI Code suggestions popup */}
                    <AICodeSuggestions
                        code={currentTab?.content || ''}
                        language={language}
                        onAcceptSuggestion={handleApplySuggestion}
                    />
                </div>

                {/* Custom Minimap */}
                <AnimatePresence>
                    {showActivityPanel && (
                        <motion.div
                            initial={{ width: 0, opacity: 0 }}
                            animate={{ width: '200px', opacity: 1 }}
                            exit={{ width: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="h-full bg-editor-sidebar border-l border-editor-border"
                        >
                            <Minimap
                                code={currentTab?.content || ''}
                                height={500}
                                onNavigate={navigateToLine}
                                cursors={cursors}
                                collaborators={collaborators.filter(c => c.isActive)}
                            />
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Error analyzer panel */}
                <AnimatePresence>
                    {showErrorPanel && (
                        <motion.div
                            initial={{ width: 0, opacity: 0 }}
                            animate={{ width: '300px', opacity: 1 }}
                            exit={{ width: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="h-full"
                        >
                            <ErrorAnalyzer
                                code={currentTab?.content || ''}
                                language={language}
                            />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Status bar */}
            <div
                className="flex items-center justify-between px-3 py-1 text-xs bg-gradient-to-r from-editor-gradient-from to-editor-gradient-to text-white"
            >
                <div className="flex items-center space-x-3">
                    <span className="font-medium">{language.toUpperCase()}</span>
                    <span>
                        Ln {statusInfo.line}, Col {statusInfo.column}
                        {statusInfo.selectionLength > 0 && `, Selected ${statusInfo.selectionLength} chars`}
                    </span>
                    <span>UTF-8</span>
                    <span>{statusInfo.fileSize}</span>
                </div>
                <div className="flex items-center space-x-3">
                    <div className="flex items-center">
                        <FiGitBranch className="w-3 h-3 mr-1" />
                        <span>main</span>
                    </div>
                    <div className="flex items-center">
                        <FiUsers className="w-3 h-3 mr-1" />
                        <span>{statusInfo.collaborators} active</span>
                    </div>
                    <div className="flex items-center">
                        <FiZap className="w-3 h-3 mr-1" />
                        <span>AI Ready</span>
                    </div>
                </div>
            </div>

            {/* Terminal panel */}
            <AnimatePresence>
                {showTerminal && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: '200px', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="border-t border-editor-border bg-editor-bg overflow-hidden"
                    >
                        <div className="flex items-center justify-between px-3 py-1 bg-editor-sidebar border-b border-editor-border">
                            <span className="text-xs font-medium text-editor-text">TERMINAL</span>
                            <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                className="p-1 text-editor-text-dim hover:text-editor-text rounded"
                                onClick={() => setShowTerminal(false)}
                            >
                                <FiX className="w-3 h-3" />
                            </motion.button>
                        </div>
                        <div className="p-2 text-editor-text-dim font-mono text-sm h-full overflow-auto">
                            <div className="mb-1">$ npm run dev</div>
                            <div className="text-green-400 mb-1"> project@1.0.0 dev</div>
                            <div className="text-green-400 mb-1"> next dev</div>
                            <div className="mb-1">- ready started server on 0.0.0.0:3000, url: http://localhost:3000</div>
                            <div className="mb-1">- event compiled client and server successfully in 382 ms (17 modules)</div>
                            <div className="mb-1">- wait compiling...</div>
                            <div className="text-yellow-400 mb-1">- warn You have enabled experimental feature (appDir) in next.config.js.</div>
                            <div className="mb-1">- event compiled client and server successfully in 258 ms (17 modules)</div>
                            <div className="animate-pulse text-editor-accent">$</div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}