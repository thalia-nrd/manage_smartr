'use client';
import React, { useState } from 'react';
import { ColorType } from '@/types/color';
import { Badge } from './Badge';
import { ColorLabel } from '../ui/color-label';

export interface TabConfig {
  id: string;
  label: string;
  count: number;
  color: ColorType;
  content: React.ReactNode;
}
interface TabBoxProps {
  tabs: TabConfig[];
}

export const TabBox = ({ tabs }: TabBoxProps) => {
  const [activeTabIndex, setActiveTabIndex] = useState(0);

  const activeTabData = tabs[activeTabIndex];

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-transparent">
      {/* tab header */}
      <div className="flex">
        {tabs.map((tab, index) => {
          const isActive = activeTabIndex === index;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTabIndex(index)}
              style={{ width: `${100 / tabs.length}%` }}
              className={`px-4 pt-4 pb-8 font-extrabold text-xl transition-all rounded-t-2xl -mb-4 ${
                isActive
                  ? 'bg-white shadow-sm z-0'
                  : 'bg-transparent cursor-pointer'
              }`}
            >
              <ColorLabel
                className={`relative px-4 py-2 w-full inline-flex items-center justify-center font-extrabold text-xl ${
                  !isActive && `opacity-50 bg-transparent`
                }`}
                color={tab.color}
                rounded={'lg'}
              >
                {tab.label}
                <Badge
                  color={tab.color}
                  count={tab.count}
                  className="absolute -top-2 -right-1"
                />
              </ColorLabel>
            </button>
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
