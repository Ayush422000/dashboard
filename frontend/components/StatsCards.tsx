'use client';

import React, { useMemo } from 'react';
import { DataRow } from '@/lib/api';

interface StatsCardsProps {
  data: DataRow[];
}

export const StatsCards: React.FC<StatsCardsProps> = ({ data }) => {
  const stats = useMemo(() => {
    const totalRecords = data.length;
    const avgIntensity = data
      .filter((row) => row.intensity !== null)
      .reduce((sum, row) => sum + (row.intensity || 0), 0) /
      data.filter((row) => row.intensity !== null).length || 0;
    
    const avgLikelihood = data
      .filter((row) => row.likelihood !== null)
      .reduce((sum, row) => sum + (row.likelihood || 0), 0) /
      data.filter((row) => row.likelihood !== null).length || 0;
    
    const avgRelevance = data
      .filter((row) => row.relevance !== null)
      .reduce((sum, row) => sum + (row.relevance || 0), 0) /
      data.filter((row) => row.relevance !== null).length || 0;

    const uniqueCountries = new Set(data.filter((row) => row.country).map((row) => row.country)).size;
    const uniqueSectors = new Set(data.filter((row) => row.sector).map((row) => row.sector)).size;

    return {
      totalRecords,
      avgIntensity: Math.round(avgIntensity * 10) / 10,
      avgLikelihood: Math.round(avgLikelihood * 10) / 10,
      avgRelevance: Math.round(avgRelevance * 10) / 10,
      uniqueCountries,
      uniqueSectors,
    };
  }, [data]);

  const StatCard: React.FC<{
    title: string;
    value: string | number;
    icon: React.ReactNode;
    color: string;
    borderColor: string;
    glowColor: string;
    accentColor: string;
    change?: string;
  }> = ({ title, value, icon, color, borderColor, glowColor, accentColor, change }) => {
    return (
      <div className={`group bg-white dark:bg-gray-800 rounded-xl border-2 ${borderColor} p-6 shadow-card dark:shadow-gray-900/50 hover:shadow-2xl transition-[transform,box-shadow] duration-300 ease-out relative overflow-hidden transform-gpu will-change-transform hover:-translate-y-2 flex flex-col justify-between h-full min-h-[140px]`}>
        {/* Animated background glow on hover */}
        <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out pointer-events-none`}>
          <div className={`absolute inset-0 bg-gradient-to-br ${glowColor} to-transparent opacity-30 dark:opacity-20 rounded-xl blur-xl`}></div>
        </div>
        
        {/* Shine/sweep effect on hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 dark:group-hover:opacity-50 transition-opacity duration-700 ease-out pointer-events-none overflow-hidden rounded-xl">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 dark:via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out transform-gpu"></div>
        </div>
        
        <div className="relative z-10 flex flex-col">
          <div className="flex items-start gap-2 mb-3 min-h-[40px]">
            <div className={`${color} opacity-70 group-hover:opacity-100 transition-opacity duration-300 flex-shrink-0 pt-0.5`}>
              {icon}
            </div>
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400 group-hover:text-gray-800 dark:group-hover:text-gray-200 transition-colors duration-300 leading-5 flex-1">{title}</p>
          </div>
          <h3 className={`text-3xl font-bold ${color} group-hover:scale-105 transform-gpu transition-transform duration-300`}>{value}</h3>
          {change && (
            <p className={`text-xs mt-2 font-medium ${change.startsWith('+') ? 'text-success-600 dark:text-success-400' : 'text-danger-600 dark:text-danger-400'}`}>
              {change}
            </p>
          )}
        </div>
        
        {/* Animated bottom border accent */}
        <div className={`absolute bottom-0 left-0 right-0 h-1 ${accentColor} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-xl transform-gpu`}></div>
      </div>
    );
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-6 transform-gpu w-full" style={{ contain: 'layout style paint' }}>
      <StatCard
        title="Total Records"
        value={stats.totalRecords}
        icon={
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
          </svg>
        }
        color="text-primary-600 dark:text-primary-400"
        borderColor="border-primary-200 dark:border-primary-700"
        glowColor="from-primary-100"
        accentColor="bg-primary-500"
      />
      <StatCard
        title="Avg Intensity"
        value={stats.avgIntensity}
        icon={
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
          </svg>
        }
        color="text-danger-600 dark:text-danger-400"
        borderColor="border-danger-200 dark:border-danger-700"
        glowColor="from-danger-100"
        accentColor="bg-danger-500"
      />
      <StatCard
        title="Avg Likelihood"
        value={stats.avgLikelihood}
        icon={
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
        }
        color="text-warning-600 dark:text-warning-400"
        borderColor="border-warning-200 dark:border-warning-700"
        glowColor="from-warning-100"
        accentColor="bg-warning-500"
      />
      <StatCard
        title="Avg Relevance"
        value={stats.avgRelevance}
        icon={
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
          </svg>
        }
        color="text-success-600 dark:text-success-400"
        borderColor="border-success-200 dark:border-success-700"
        glowColor="from-success-100"
        accentColor="bg-success-500"
      />
      <StatCard
        title="Countries"
        value={stats.uniqueCountries}
        icon={
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        }
        color="text-cyan-600 dark:text-cyan-400"
        borderColor="border-cyan-200 dark:border-cyan-700"
        glowColor="from-cyan-100"
        accentColor="bg-cyan-500"
      />
      <StatCard
        title="Sectors"
        value={stats.uniqueSectors}
        icon={
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
          </svg>
        }
        color="text-purple-600 dark:text-purple-400"
        borderColor="border-purple-200 dark:border-purple-700"
        glowColor="from-purple-100"
        accentColor="bg-purple-500"
      />
    </div>
  );
};

