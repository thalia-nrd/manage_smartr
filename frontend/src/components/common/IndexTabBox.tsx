'use client';
import React, { useState } from 'react';
import { ColorType } from '@/types/color';
import { Badge } from './Badge';
import { ColorLabel } from '../ui/color-label';
import { cn } from '@/lib/utils';

export interface IndexTabConfig {
  id: string;
  label: string;
  count: number;
  color: ColorType;
  content: React.ReactNode;
}

interface IndexTabBoxProps {
  tabs: IndexTabConfig[];
  className?: string;
}

export const IndexTabBox = ({ tabs, className }: IndexTabBoxProps) => {
  const [activeTabIndex, setActiveTabIndex] = useState(0);

  const activeTabData = tabs[activeTabIndex];

  return (
    <div className={cn('w-full max-w-6xl mx-auto bg-transparent', className)}>
      {/* tab header */}
      <div className="flex">
        {tabs.map((tab, index) => {
          const isActive = activeTabIndex === index;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTabIndex(index)}
              style={{ width: `${100 / tabs.length}%` }}
              className={`px-2 pt-2 pb-6 font-extrabold transition-all rounded-t-2xl -mb-4 ${
                isActive
                  ? 'bg-white shadow-sm z-0'
                  : 'bg-transparent cursor-pointer'
              }`}
            >
              <ColorLabel
                className={`relative py-2 w-full inline-flex items-center justify-center font-extrabold ${
                  !isActive && `opacity-50 bg-transparent`
                }`}
                color={tab.color}
                rounded={'lg'}
              >
                {tab.label}
                <Badge
                  color={tab.color}
                  count={tab.count}
                  className="absolute -top-1 -right-1"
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
