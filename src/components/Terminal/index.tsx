import React, { useState, useRef, useEffect } from 'react';
import { FiX, FiPlus, FiChevronUp, FiChevronDown } from 'react-icons/fi';
import { motion } from 'framer-motion';

export default function Terminal() {
    const [commands, setCommands] = useState<{ input: string; output: string }[]>([]);
    const [inputValue, setInputValue] = useState('');
    const [commandHistory, setCommandHistory] = useState<string[]>([]);
    const [historyIndex, setHistoryIndex] = useState(-1);
    const inputRef = useRef<HTMLInputElement>(null);
    const terminalRef = useRef<HTMLDivElement>(null);

    const terminalGreeting = "CodeCraft Terminal v1.0.0\nType 'help' to see available commands.";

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

    // Focus input on load
    useEffect(() => {
        focusInput();
    }, []);

    return (
        <div
            className="flex flex-col h-full bg-[#1e1e1e] text-white font-mono"
            onClick={focusInput}
        >
            <div className="flex items-center justify-between px-3 py-1 bg-[#252526] border-b border-gray-800">
                <div className="flex items-center">
                    <span className="text-xs">TERMINAL</span>
                </div>
                <div className="flex space-x-1">
                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-1 text-gray-400 hover:text-white rounded"
                    >
                        <FiChevronUp className="w-3 h-3" />
                    </motion.button>
                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-1 text-gray-400 hover:text-white rounded"
                    >
                        <FiChevronDown className="w-3 h-3" />
                    </motion.button>
                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-1 text-gray-400 hover:text-white rounded"
                    >
                        <FiPlus className="w-3 h-3" />
                    </motion.button>
                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-1 text-gray-400 hover:text-white rounded"
                    >
                        <FiX className="w-3 h-3" />
                    </motion.button>
                </div>
            </div>

            <div
                ref={terminalRef}
                className="flex-1 overflow-y-auto p-2 text-sm"
            >
                {/* Terminal greeting */}
                <div className="mb-2 text-gray-400">{terminalGreeting}</div>

                {/* Commands history */}
                {commands.map((cmd, index) => (
                    <div key={index} className="mb-2">
                        <div className="flex">
                            <span className="text-green-400">developer@localhost:~$</span>
                            <span className="ml-2">{cmd.input}</span>
                        </div>
                        <div className="mt-1 whitespace-pre-line">{cmd.output}</div>
                    </div>
                ))}

                {/* Input prompt */}
                <form onSubmit={handleSubmit} className="flex items-center">
                    <span className="text-green-400">developer@localhost:~$</span>
                    <input
                        ref={inputRef}
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={handleKeyDown}
                        className="flex-1 ml-2 bg-transparent outline-none caret-white"
                        spellCheck="false"
                        autoComplete="off"
                    />
                </form>
            </div>
        </div>
    );
}