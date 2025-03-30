import React, { useState, useRef, useEffect } from 'react';
import { FiX, FiPlus, FiChevronUp, FiChevronDown, FiMaximize2, FiMinimize2 } from 'react-icons/fi';
import { motion } from 'framer-motion';

interface TerminalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function Terminal({ isOpen, onClose }: TerminalProps) {
    const [commands, setCommands] = useState<{ input: string; output: string }[]>([]);
    const [inputValue, setInputValue] = useState('');
    const [commandHistory, setCommandHistory] = useState<string[]>([]);
    const [historyIndex, setHistoryIndex] = useState(-1);
    const [terminalHeight, setTerminalHeight] = useState<string>("200px");
    const [isMaximized, setIsMaximized] = useState(false);

    const inputRef = useRef<HTMLInputElement>(null);
    const terminalRef = useRef<HTMLDivElement>(null);
    const resizeStartYRef = useRef<number>(0);
    const initialHeightRef = useRef<number>(200);

    const terminalGreeting = "CodeCraft Terminal v1.0.0\nWelcome to the future of coding.\nType 'help' to see available commands.";

    // Define available commands
    const availableCommands: Record<string, { description: string; action: (args: string[]) => string }> = {
        help: {
            description: 'Show available commands',
            action: () => {
                return Object.keys(availableCommands)
                    .map((cmd) => `${cmd} - ${availableCommands[cmd].description}`)
                    .join('\n');
            },
        },
        clear: {
            description: 'Clear the terminal',
            action: () => {
                setCommands([]);
                return '';
            },
        },
        echo: {
            description: 'Echo a message',
            action: (args) => args.join(' '),
        },
        date: {
            description: 'Show current date and time',
            action: () => new Date().toString(),
        },
        ls: {
            description: 'List files in the current directory',
            action: () => 'App.tsx\nindex.css\nmain.tsx\npackage.json\ntsconfig.json\nREADME.md',
        },
        pwd: {
            description: 'Print working directory',
            action: () => '/home/user/project',
        },
        whoami: {
            description: 'Display current user',
            action: () => 'developer',
        },
        npm: {
            description: 'Run npm commands',
            action: (args) => {
                if (args[0] === 'start') {
                    return 'Starting development server...\n> project@0.1.0 start\n> vite\n\n🚀 Server running at http://localhost:5173/';
                } else if (args[0] === 'build') {
                    return 'Building for production...\n> project@0.1.0 build\n> vite build\n\nvite v4.4.9 building for production...\n✓ 40 modules transformed.\n✓ Built in 2.36s';
                } else {
                    return `Unknown npm command: ${args[0]}`;
                }
            },
        },
        theme: {
            description: 'Change terminal theme',
            action: (args) => {
                if (args.length === 0) {
                    return 'Available themes: dark, light, matrix, neon';
                }
                const theme = args[0].toLowerCase();
                switch (theme) {
                    case 'dark':
                    case 'light':
                    case 'matrix':
                    case 'neon':
                        return `Terminal theme changed to ${theme}`;
                    default:
                        return `Unknown theme: ${theme}. Available themes: dark, light, matrix, neon`;
                }
            }
        },
        ai: {
            description: 'Interact with the AI assistant',
            action: (args) => {
                if (args.length === 0) {
                    return 'How can I help you? Try "ai analyze", "ai suggest", or "ai explain"';
                }
                const command = args[0].toLowerCase();
                switch (command) {
                    case 'analyze':
                        return 'Analyzing your current code...\n\nAnalysis complete. Your code has 0 errors, 2 warnings, and 3 suggestions for improvement.';
                    case 'suggest':
                        return 'Based on your codebase, I suggest refactoring the AuthService to use async/await instead of Promise chains.';
                    case 'explain':
                        return 'The selected code is using React\'s useEffect hook to fetch data when the component mounts and whenever the "id" dependency changes.';
                    default:
                        return `Unknown AI command: ${command}. Try "ai analyze", "ai suggest", or "ai explain"`;
                }
            }
        }
    };

    // Start resizing terminal
    const startResize = (e: React.MouseEvent) => {
        e.preventDefault();
        resizeStartYRef.current = e.clientY;
        const computedHeight = window.getComputedStyle(terminalRef.current!).height;
        initialHeightRef.current = parseInt(computedHeight, 10);

        document.addEventListener('mousemove', handleResize);
        document.addEventListener('mouseup', stopResize);
    };

    // Handle terminal resize
    const handleResize = (e: MouseEvent) => {
        if (!terminalRef.current) return;

        const deltaY = resizeStartYRef.current - e.clientY;
        const newHeight = initialHeightRef.current + deltaY;

        // Set minimum height
        if (newHeight >= 100) {
            setTerminalHeight(`${newHeight}px`);
        }
    };

    // Stop resizing terminal
    const stopResize = () => {
        document.removeEventListener('mousemove', handleResize);
        document.removeEventListener('mouseup', stopResize);
    };

    // Toggle maximize/minimize terminal
    const toggleMaximize = () => {
        if (isMaximized) {
            setTerminalHeight('200px');
        } else {
            setTerminalHeight('calc(100vh - 88px)'); // Full height minus header
        }
        setIsMaximized(!isMaximized);
    };

    // Focus input when terminal is clicked
    const focusInput = () => {
        if (inputRef.current) {
            inputRef.current.focus();
        }
    };

    // Execute command
    const executeCommand = (command: string) => {
        const trimmedCommand = command.trim();

        if (!trimmedCommand) {
            return;
        }

        const commandParts = trimmedCommand.split(' ');
        const commandName = commandParts[0];
        const args = commandParts.slice(1);

        let output = '';

        if (availableCommands[commandName]) {
            output = availableCommands[commandName].action(args);
        } else {
            output = `Command not found: ${commandName}. Type 'help' to see available commands.`;
        }

        const newCommand = { input: command, output };

        if (commandName !== 'clear') {
            setCommands((prevCommands) => [...prevCommands, newCommand]);
        }

        // Add to command history
        setCommandHistory((prev) => [command, ...prev]);
        setHistoryIndex(-1);

        // Scroll to bottom
        setTimeout(() => {
            if (terminalRef.current) {
                terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
            }
        }, 0);
    };

    // Handle input submission
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        executeCommand(inputValue);
        setInputValue('');
    };

    // Handle key navigation through command history
    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (historyIndex < commandHistory.length - 1) {
                const newIndex = historyIndex + 1;
                setHistoryIndex(newIndex);
                setInputValue(commandHistory[newIndex]);
            }
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (historyIndex > 0) {
                const newIndex = historyIndex - 1;
                setHistoryIndex(newIndex);
                setInputValue(commandHistory[newIndex]);
            } else if (historyIndex === 0) {
                setHistoryIndex(-1);
                setInputValue('');
            }
        }
    };

    // Focus input on load and whenever terminal opens
    useEffect(() => {
        if (isOpen) {
            focusInput();
        }
    }, [isOpen]);

    return (
        <div
            className="flex flex-col bg-editor-bg border-t border-editor-border"
            style={{ height: terminalHeight }}
        >
            {/* Resize handle */}
            <div
                className="h-1 cursor-row-resize bg-editor-border hover:bg-editor-accent"
                onMouseDown={startResize}
            ></div>

            <div
                ref={terminalRef}
                className="flex flex-col flex-1 overflow-hidden font-mono"
                onClick={focusInput}
            >
                <div className="flex items-center justify-between px-3 py-1 bg-editor-sidebar border-b border-editor-border">
                    <div className="flex items-center">
                        <span className="text-xs font-medium text-editor-text">TERMINAL</span>
                    </div>
                    <div className="flex space-x-1">
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-1 text-editor-text-dim hover:text-editor-text rounded"
                            onClick={toggleMaximize}
                            title={isMaximized ? "Minimize" : "Maximize"}
                        >
                            {isMaximized ? <FiMinimize2 className="w-3.5 h-3.5" /> : <FiMaximize2 className="w-3.5 h-3.5" />}
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-1 text-editor-text-dim hover:text-editor-text rounded"
                            title="New Terminal"
                        >
                            <FiPlus className="w-3.5 h-3.5" />
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-1 text-editor-text-dim hover:text-editor-text rounded"
                            onClick={onClose}
                            title="Close Terminal"
                        >
                            <FiX className="w-3.5 h-3.5" />
                        </motion.button>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-2 text-sm bg-[#0d1117] text-editor-text">
                    {/* Terminal greeting */}
                    <div className="mb-2 text-editor-text-dim">{terminalGreeting}</div>

                    {/* Commands history */}
                    {commands.map((cmd, index) => (
                        <div key={index} className="mb-2">
                            <div className="flex">
                                <span className="text-editor-accent">developer@codecraft:~$</span>
                                <span className="ml-2">{cmd.input}</span>
                            </div>
                            <div className="mt-1 whitespace-pre-line">{cmd.output}</div>
                        </div>
                    ))}

                    {/* Input prompt */}
                    <form onSubmit={handleSubmit} className="flex items-center">
                        <span className="text-editor-accent">developer@codecraft:~$</span>
                        <input
                            ref={inputRef}
                            type="text"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyDown={handleKeyDown}
                            className="flex-1 ml-2 bg-transparent outline-none caret-editor-accent text-editor-text terminal-input"
                            spellCheck="false"
                            autoComplete="off"
                        />
                    </form>
                </div>
            </div>
        </div>
    );
}