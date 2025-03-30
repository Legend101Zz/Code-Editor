import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface MinimapProps {
    code: string;
    height: number;
    onNavigate: (lineNumber: number) => void;
}

interface CollaboratorPosition {
    id: string;
    name: string;
    color: string;
    line: number;
}

export default function Minimap({ code, height, onNavigate }: MinimapProps) {
    const [activeLinePercentage, setActiveLinePercentage] = useState<number>(0);
    const [collaborators, setCollaborators] = useState<CollaboratorPosition[]>([]);
    const [isCollaborationEnabled, setIsCollaborationEnabled] = useState<boolean>(true);

    const lines = code.split('\n');
    const totalLines = lines.length;

    // Calculate line heights
    const lineHeight = Math.max(1, Math.min(2, Math.floor(height / totalLines)));
    const visibleHeight = height - 10; // Adjust for padding

    // Mock collaborators
    useEffect(() => {
        if (isCollaborationEnabled) {
            // Simulate collaborators at different positions
            const mockCollaborators = [
                { id: '1', name: 'Sarah', color: '#FF5F5F', line: Math.floor(totalLines * 0.2) },
                { id: '2', name: 'Mike', color: '#5FD3FF', line: Math.floor(totalLines * 0.5) },
                { id: '3', name: 'Alex', color: '#5FFF8F', line: Math.floor(totalLines * 0.8) },
            ];

            setCollaborators(mockCollaborators);

            // Simulate collaborators moving
            const interval = setInterval(() => {
                setCollaborators(prevCollaborators =>
                    prevCollaborators.map(collab => ({
                        ...collab,
                        line: Math.max(0, Math.min(totalLines - 1,
                            collab.line + Math.floor(Math.random() * 5) - 2
                        ))
                    }))
                );
            }, 5000);

            return () => clearInterval(interval);
        } else {
            setCollaborators([]);
        }
    }, [totalLines, isCollaborationEnabled]);

    // Simulate active line updates
    useEffect(() => {
        const scrollInterval = setInterval(() => {
            setActiveLinePercentage(prev => (prev + 0.01) % 1);
        }, 500);

        return () => clearInterval(scrollInterval);
    }, []);

    // Handle minimap click
    const handleMinimapClick = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const offsetY = e.clientY - rect.top;
        const percentage = offsetY / rect.height;
        const lineNumber = Math.floor(percentage * totalLines);

        onNavigate(lineNumber);
    };

    return (
        <div className="relative h-full w-16 bg-[#252526] border-l border-gray-800 pr-1 pl-1">
            {/* Toggle collaboration button */}
            <motion.button
                className={`absolute top-1 right-1 w-3 h-3 rounded-full z-10 ${isCollaborationEnabled ? 'bg-green-500' : 'bg-gray-500'
                    }`}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsCollaborationEnabled(!isCollaborationEnabled)}
                title={isCollaborationEnabled ? 'Disable collaboration' : 'Enable collaboration'}
            />

            {/* Code minimap */}
            <div
                className="w-full h-full py-5 cursor-pointer"
                onClick={handleMinimapClick}
            >
                {lines.map((line, index) => {
                    // Calculate content length (max 100%)
                    const contentLength = Math.min(1, line.length / 80);
                    const lineColor = line.trim().startsWith('//') || line.trim().startsWith('/*')
                        ? '#6A9955'  // Comment color
                        : line.includes('function') || line.includes('class') || line.includes('const')
                            ? '#569CD6'  // Keywords
                            : '#CCCCCC';  // Default

                    return (
                        <div
                            key={index}
                            className="w-full"
                            style={{
                                height: `${lineHeight}px`,
                                marginBottom: '1px'
                            }}
                        >
                            <div
                                className="h-full rounded-sm opacity-60"
                                style={{
                                    width: `${contentLength * 100}%`,
                                    backgroundColor: lineColor,
                                    minWidth: line.trim() ? '2px' : '0'
                                }}
                            />
                        </div>
                    );
                })}

                {/* Active line indicator */}
                <div
                    className="absolute w-full h-6 border-2 border-white border-opacity-40 pointer-events-none left-0"
                    style={{
                        top: `${activeLinePercentage * visibleHeight + 5}px`
                    }}
                />

                {/* Collaborator positions */}
                {collaborators.map((collab) => {
                    const position = (collab.line / totalLines) * visibleHeight + 5;

                    return (
                        <motion.div
                            key={collab.id}
                            className="absolute left-0 flex items-center"
                            style={{ top: `${position}px` }}
                            initial={{ x: -20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ duration: 0.3 }}
                        >
                            <div
                                className="w-2 h-2 rounded-full"
                                style={{ backgroundColor: collab.color }}
                            />
                            <div className="ml-1 text-[8px] text-white bg-gray-800 px-1 rounded">
                                {collab.name}
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
}