'use client';
import React, { useState } from 'react';
import { ColorType } from '@/types/color';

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
  const [activeTab, setActiveTab] = useState('readyToOrder');

  const getActiveTabBackgroundColor = (color: ColorType): string => {
    const colorMap: Record<ColorType, string> = {
      primary: 'bg-blue-50',
      red: 'bg-red-50',
      green: 'bg-green-50',
      blue: 'bg-blue-50',
      yellow: 'bg-yellow-50',
      purple: 'bg-purple-50',
      brown: 'bg-amber-50',
      gray: 'bg-gray-50',
      black: 'bg-gray-100',
      white: 'bg-gray-50',
    };
    return colorMap[color];
  };

  const getTabTextColor = (color: ColorType): string => {
    const colorMap: Record<ColorType, string> = {
      primary: 'text-blue-500',
      red: 'text-red-500',
      green: 'text-green-500',
      blue: 'text-blue-500',
      yellow: 'text-yellow-500',
      purple: 'text-purple-500',
      brown: 'text-amber-500',
      gray: 'text-gray-500',
      black: 'text-black',
      white: 'text-gray-500',
    };
    return colorMap[color];
  };

  const getBadgeColor = (color: ColorType): string => {
    const colorMap: Record<ColorType, string> = {
      primary: 'bg-blue-500',
      red: 'bg-red-500',
      green: 'bg-green-500',
      blue: 'bg-blue-500',
      yellow: 'bg-yellow-500',
      purple: 'bg-purple-500',
      brown: 'bg-amber-600',
      gray: 'bg-gray-500',
      black: 'bg-black',
      white: 'bg-gray-100 text-gray-800',
    };
    return colorMap[color];
  };

  const activeTabData = tabs.find((tab) => tab.id === activeTab);

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-transparent">
      {/* tab header */}
      <div className="flex">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{ width: `${100 / tabs.length}%` }}
              className={`px-4 pt-4 pb-8 font-extrabold text-xl transition-all rounded-t-2xl -mb-4 ${
                isActive ? 'bg-white shadow-sm z-0' : 'bg-transparent'
              }`}
            >
              <span
                className={`relative px-4 py-2 rounded-xl w-full inline-flex items-center justify-center ${getTabTextColor(
                  tab.color
                )} ${
                  isActive
                    ? `${getActiveTabBackgroundColor(tab.color)}`
                    : `opacity-50`
                }`}
              >
                {tab.label}
                <span
                  className={`absolute -top-2 -right-1 inline-flex items-center justify-center min-w-6 h-6 px-1.5 text-xs font-bold text-white rounded-full ${getBadgeColor(
                    tab.color
                  )}`}
                  style={{ aspectRatio: '1 / 1' }}
                >
                  {tab.count}
                </span>
              </span>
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
