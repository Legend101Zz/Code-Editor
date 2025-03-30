// eslint-disable-next-line @typescript-eslint/ban-ts-comment
//@ts-nocheck
'use client';

import React, { useState } from 'react';
import Sidebar from '@/components/Sidebar/index';
import Topbar from '@/components/TopBar';
import Editor from '@/components/Editor/index';
import Terminal from '@/components/Terminal/index';
import Split from 'react-split';
import { motion } from 'framer-motion';

export default function Home() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isTerminalOpen, setIsTerminalOpen] = useState(true);

  return (
    <div className="h-screen flex flex-col bg-[#1e1e1e] text-white overflow-hidden">
      <Topbar
        toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        toggleTerminal={() => setIsTerminalOpen(!isTerminalOpen)}
      />

      <div className="flex-1 flex overflow-hidden">
        {isSidebarOpen && (
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 250 }}
            exit={{ width: 0 }}
            className="w-[250px] border-r border-gray-800"
          >
            <Sidebar />
          </motion.div>
        )}

        <div className="flex-1 flex flex-col overflow-hidden">
          <Split
            className="split-vertical"
            direction="vertical"
            sizes={isTerminalOpen ? [70, 30] : [100, 0]}
            minSize={0}
            snapOffset={50}
            gutterSize={5}
            gutterAlign="center"
            dragInterval={1}
          >
            <div className="overflow-hidden">
              <Editor toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
            </div>

            {isTerminalOpen && (
              <div className="bg-[#1e1e1e] border-t border-gray-800">
                <Terminal
                  isOpen={isTerminalOpen}
                  onClose={() => setIsTerminalOpen(false)}
                />
              </div>
            )}
          </Split>
        </div>
      </div>
    </div>
  );
}