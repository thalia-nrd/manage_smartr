'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

export interface OutlineTabConfig {
  id: string;
  label: string;
  content: React.ReactNode;
}
interface OutlineTabBoxProps {
  tabs: OutlineTabConfig[];
}

export const OutlineTabBox = ({ tabs }: OutlineTabBoxProps) => {
  const [activeTabIndex, setActiveTabIndex] = useState(0);

  const activeTabData = tabs[activeTabIndex];

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-transparent">
      {/* tab header */}
      <div className="flex gap-2">
        {tabs.map((tab, index) => {
          const isActive = activeTabIndex === index;
          return (
            <div key={tab.id} className="relative flex-shrink min-w-0">
              <button
                onClick={() => setActiveTabIndex(index)}
                className="w-full px-6 pt-3 transition-colors"
              >
                <span
                  className={`inline-flex shrink-0 min-w-0 font-extrabold text-2xl pb-3 transition-colors ${
                    isActive ? 'text-gray-700' : 'text-gray-400 cursor-pointer'
                  }`}
                >
                  {tab.label}
                </span>
              </button>

              {isActive && (
                <motion.div
                  layoutId="activeTabBorder"
                  className="absolute bottom-0 left-6 right-6 h-1 bg-gray-700"
                  transition={{
                    type: 'tween',
                    stiffness: 380,
                    damping: 30,
                  }}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* for contents */}
      <div className="bg-white rounded-2xl shadow-sm p-6 min-h-96 relative z-20">
        {activeTabData?.content}
      </div>
    </div>
  );
};
