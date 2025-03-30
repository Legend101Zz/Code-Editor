'use client';

import React, { useState, useEffect } from 'react';
import Editor, { Monaco } from '@monaco-editor/react';
import { FiSettings, FiSave, FiShare2, FiZap } from 'react-icons/fi';
import { motion } from 'framer-motion';
import EditorTabs from './EditorTabs';
import ThemeSelector from './ThemeSelector';
import LanguageSelector from './LanguageSelector';
import AICodeSuggestions from './AICodeSuggestions';
import Minimap from './Minimap';
import ErrorAnalyzer from './ErrorAnalyzer';
import { useHotkeys } from 'react-hotkeys-hook';

// Sample initial code
const INITIAL_CODE = `// Welcome to CodeCraft Editor
import React from 'react';

function App() {
  return (
    <div className="app">
      <h1>Hello, World!</h1>
      <p>Start coding something amazing!</p>
    </div>
  );
}

export default App;
`;

const languages = ['javascript', 'typescript', 'html', 'css', 'json', 'python', 'cpp', 'java'];
const themes = ['vs-dark', 'light', 'hc-black', 'monokai', 'github', 'solarized-dark', 'nord'];

interface Tab {
    id: string;
    name: string;
    language: string;
    content: string;
}


export default function CodeEditor() {
    const [tabs, setTabs] = useState<Tab[]>([
        { id: '1', name: 'App.tsx', language: 'typescript', content: INITIAL_CODE }
    ]);
    const [activeTab, setActiveTab] = useState<string>('1');
    const [theme, setTheme] = useState<string>('vs-dark');
    const [language, setLanguage] = useState<string>('typescript');
    const [editorOptions, setEditorOptions] = useState({
        fontSize: 14,
        lineNumbers: 'on',
        minimap: { enabled: false }, // Disable built-in minimap as we're using our custom one
        scrollBeyondLastLine: false,
        wordWrap: 'on',
        renderLineHighlight: 'all',
        cursorBlinking: 'smooth',
        cursorSmoothCaretAnimation: true,
        smoothScrolling: true
    });
    const [showErrorPanel, setShowErrorPanel] = useState<boolean>(true);

    // Get current active tab
    const currentTab = tabs.find(tab => tab.id === activeTab);

    // Monaco instance reference
    const [monacoInstance, setMonacoInstance] = useState<Monaco | null>(null);

    // Editor reference
    const [editorInstance, setEditorInstance] = useState<any>(null);

    // Handle editor mount and configuration
    const handleEditorDidMount = (editor: any, monaco: Monaco) => {
        setMonacoInstance(monaco);
        setEditorInstance(editor);

        // Add custom themes
        monaco.editor.defineTheme('monokai', {
            base: 'vs-dark',
            inherit: true,
            rules: [
                { token: 'comment', foreground: '75715e' },
                { token: 'string', foreground: 'e6db74' },
                { token: 'keyword', foreground: 'f92672' },
            ],
            colors: {
                'editor.foreground': '#f8f8f2',
                'editor.background': '#272822',
                'editor.selectionBackground': '#49483e',
                'editor.lineHighlightBackground': '#3e3d32',
            }
        });

        monaco.editor.defineTheme('nord', {
            base: 'vs-dark',
            inherit: true,
            rules: [
                { token: 'comment', foreground: '616e88' },
                { token: 'string', foreground: 'a3be8c' },
                { token: 'keyword', foreground: '81a1c1' },
            ],
            colors: {
                'editor.foreground': '#d8dee9',
                'editor.background': '#2e3440',
                'editor.selectionBackground': '#434c5e',
                'editor.lineHighlightBackground': '#3b4252',
            }
        });

        // Add editor actions
        editor.addAction({
            id: 'save-file',
            label: 'Save File',
            keybindings: [monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyS],
            run: () => handleSave()
        });

        // Add code analysis action
        editor.addAction({
            id: 'analyze-code',
            label: 'Analyze Code',
            keybindings: [monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyL],
            run: () => setShowErrorPanel(!showErrorPanel)
        });
    };

    // Handle code change
    const handleCodeChange = (value: string | undefined) => {
        if (!value) return;

        setTabs(tabs.map(tab => {
            if (tab.id === activeTab) {
                return { ...tab, content: value };
            }
            return tab;
        }));
    };

    // Add new tab
    const addNewTab = () => {
        const newId = (tabs.length + 1).toString();
        const newTab = {
            id: newId,
            name: `file${newId}.ts`,
            language: 'typescript',
            content: '// Write your code here...'
        };

        setTabs([...tabs, newTab]);
        setActiveTab(newId);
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
        console.log('File saved:', currentTab);
        // Show a save animation
    };

    // Keyboard shortcuts
    useHotkeys('ctrl+n', (e) => {
        e.preventDefault();
        addNewTab();
    });

    useHotkeys('ctrl+w', (e) => {
        e.preventDefault();
        closeTab(activeTab);
    });

    // Update editor language when tab changes
    useEffect(() => {
        if (currentTab) {
            setLanguage(currentTab.language);
        }
    }, [activeTab, currentTab]);

    // Apply theme change
    useEffect(() => {
        if (monacoInstance) {
            monacoInstance.editor.setTheme(theme);
        }
    }, [theme, monacoInstance]);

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

    // Status line information
    const [statusInfo, setStatusInfo] = useState({ line: 1, column: 1 });

    useEffect(() => {
        if (editorInstance) {
            const disposable = editorInstance.onDidChangeCursorPosition((e) => {
                setStatusInfo({
                    line: e.position.lineNumber,
                    column: e.position.column
                });
            });

            return () => disposable.dispose();
        }
    }, [editorInstance]);

    return (
        <div className="flex flex-col h-full">
            <div className="flex items-center justify-between p-1 bg-[#252526] border-b border-gray-800">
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
                        className="p-1 rounded hover:bg-gray-700"
                        onClick={handleSave}
                        title="Save (Ctrl+S)"
                    >
                        <FiSave className="w-4 h-4" />
                    </motion.button>

                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="p-1 rounded hover:bg-gray-700"
                        onClick={() => setShowErrorPanel(!showErrorPanel)}
                        title="Toggle Error Panel (Ctrl+L)"
                    >
                        <FiSettings className="w-4 h-4" />
                    </motion.button>
                </div>
            </div>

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
                    />

                    {/* AI Code suggestions popup */}
                    <AICodeSuggestions
                        code={currentTab?.content || ''}
                        language={language}
                        onAcceptSuggestion={handleApplySuggestion}
                    />
                </div>

                {/* Custom Minimap */}
                <Minimap
                    code={currentTab?.content || ''}
                    height={500}
                    onNavigate={navigateToLine}
                />

                {/* Error analyzer panel */}
                {showErrorPanel && (
                    <div className="w-64">
                        <ErrorAnalyzer
                            code={currentTab?.content || ''}
                            language={language}
                        />
                    </div>
                )}
            </div>

            {/* Status bar */}
            <div className="flex items-center justify-between px-3 py-1 text-xs bg-[#007acc] text-white">
                <div className="flex items-center space-x-3">
                    <span className="font-semibold">{language.toUpperCase()}</span>
                    <span>Ln {statusInfo.line}, Col {statusInfo.column}</span>
                    <span>UTF-8</span>
                </div>
                <div className="flex items-center space-x-2">
                    <FiZap className="w-3 h-3" />
                    <span>AI Assistant Active</span>
                </div>
            </div>
        </div>
    );
}