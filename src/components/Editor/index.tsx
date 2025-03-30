'use client';

import React, { useState, useEffect } from 'react';
import Editor, { Monaco } from '@monaco-editor/react';
import { FiSettings, FiSave, FiZap } from 'react-icons/fi';
import { motion } from 'framer-motion';
import EditorTabs from './EditorTabs';
import ThemeSelector from './ThemeSelector';
import LanguageSelector from './LanguageSelector';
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
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const [editorOptions, setEditorOptions] = useState({
        fontSize: 14,
        lineNumbers: 'on',
        minimap: { enabled: true },
        scrollBeyondLastLine: false,
        wordWrap: 'on'
    });

    // Get current active tab
    const currentTab = tabs.find(tab => tab.id === activeTab);

    // Monaco instance reference
    const [monacoInstance, setMonacoInstance] = useState<Monaco | null>(null);

    // Handle editor mount and configuration
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const handleEditorDidMount = (editor: any, monaco: Monaco) => {
        setMonacoInstance(monaco);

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
                        title="Settings"
                    >
                        <FiSettings className="w-4 h-4" />
                    </motion.button>
                </div>
            </div>

            <div className="flex-1 overflow-hidden">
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
            </div>

            {/* Status bar */}
            <div className="flex items-center justify-between px-3 py-1 text-xs bg-[#007acc] text-white">
                <div className="flex items-center space-x-3">
                    <span>{language.toUpperCase()}</span>
                    <span>Ln 1, Col 1</span>
                    <span>UTF-8</span>
                </div>
                <div className="flex items-center space-x-2">
                    <FiZap className="w-3 h-3" />
                    <span>AI Assistant Ready</span>
                </div>
            </div>
        </div>
    );
}