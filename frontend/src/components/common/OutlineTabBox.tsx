'use client';
import React, { useState } from 'react';

export interface OutlineTabConfig {
  id: string;
  label: string;
  content: React.ReactNode;
}
interface OutlineTabBoxProps {
  tabs: OutlineTabConfig[];
}

export const OutlineTabBox = ({ tabs }: OutlineTabBoxProps) => {
  const [activeTab, setActiveTab] = useState('readyToOrder');

  const activeTabData = tabs.find((tab) => tab.id === activeTab);

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-transparent">
      {/* tab header */}
      <div className="flex gap-2">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <div key={tab.id} className="flex-shrink min-w-0">
              <button
                onClick={() => setActiveTab(tab.id)}
                className="w-full px-6 pt-3 transition-colors"
              >
                <span
                  className={`inline-flex shrink-0 min-w-0 font-extrabold text-2xl border-b-4 pb-3 ${
                    isActive
                      ? 'text-gray-700 border-gray-700'
                      : 'text-gray-400 border-transparent cursor-pointer'
                  }`}
                >
                  {tab.label}
                </span>
              </button>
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
