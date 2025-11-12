'use client';

import React, { useState, useMemo } from 'react';
import { DataRow } from '@/lib/api';

interface DataTableProps {
  data: DataRow[];
}

export const DataTable: React.FC<DataTableProps> = ({ data }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [sortConfig, setSortConfig] = useState<{ key: keyof DataRow; direction: 'asc' | 'desc' } | null>(null);
  const itemsPerPage = 10;

  const sortedData = useMemo(() => {
    if (!sortConfig) return data;
    
    return [...data].sort((a, b) => {
      const aVal = a[sortConfig.key];
      const bVal = b[sortConfig.key];
      
      if (aVal === null || aVal === '') return 1;
      if (bVal === null || bVal === '') return -1;
      
      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return sortConfig.direction === 'asc' ? aVal - bVal : bVal - aVal;
      }
      
      const aStr = String(aVal);
      const bStr = String(bVal);
      return sortConfig.direction === 'asc' 
        ? aStr.localeCompare(bStr)
        : bStr.localeCompare(aStr);
    });
  }, [data, sortConfig]);

  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return sortedData.slice(startIndex, startIndex + itemsPerPage);
  }, [sortedData, currentPage]);

  const totalPages = Math.ceil(sortedData.length / itemsPerPage);

  const handleSort = (key: keyof DataRow) => {
    setSortConfig((prev) => {
      if (prev?.key === key) {
        return prev.direction === 'asc' 
          ? { key, direction: 'desc' }
          : null;
      }
      return { key, direction: 'asc' };
    });
  };

  const SortIcon: React.FC<{ column: keyof DataRow }> = ({ column }) => {
    if (sortConfig?.key !== column) {
      return <span className="text-gray-400">⇅</span>;
    }
    return sortConfig.direction === 'asc' ? <span>↑</span> : <span>↓</span>;
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border-2 border-gray-100 dark:border-gray-700 shadow-card dark:shadow-gray-900/50 overflow-hidden w-full">
      <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-700 bg-gradient-to-r from-cyan-50 via-blue-50 to-purple-50 dark:from-cyan-900/20 dark:via-blue-900/20 dark:to-purple-900/20">
        <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">Data Table</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">View and sort your data records</p>
      </div>
      
      <div className="overflow-x-auto w-full">
        <table className="w-full min-w-[800px]">
          <thead className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 border-b-2 border-gray-200 dark:border-gray-600">
            <tr>
              <th
                className="px-6 py-3 text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider cursor-pointer hover:bg-primary-50 dark:hover:bg-primary-900/30 transition-colors"
                onClick={() => handleSort('id')}
              >
                <div className="flex items-center gap-2">
                  ID <SortIcon column="id" />
                </div>
              </th>
              <th
                className="px-6 py-3 text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider cursor-pointer hover:bg-primary-50 dark:hover:bg-primary-900/30 transition-colors"
                onClick={() => handleSort('title')}
              >
                <div className="flex items-center gap-2">
                  Title <SortIcon column="title" />
                </div>
              </th>
              <th
                className="px-6 py-3 text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider cursor-pointer hover:bg-primary-50 dark:hover:bg-primary-900/30 transition-colors"
                onClick={() => handleSort('sector')}
              >
                <div className="flex items-center gap-2">
                  Sector <SortIcon column="sector" />
                </div>
              </th>
              <th
                className="px-6 py-3 text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider cursor-pointer hover:bg-primary-50 dark:hover:bg-primary-900/30 transition-colors"
                onClick={() => handleSort('country')}
              >
                <div className="flex items-center gap-2">
                  Country <SortIcon column="country" />
                </div>
              </th>
              <th
                className="px-6 py-3 text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider cursor-pointer hover:bg-primary-50 dark:hover:bg-primary-900/30 transition-colors"
                onClick={() => handleSort('intensity')}
              >
                <div className="flex items-center gap-2">
                  Intensity <SortIcon column="intensity" />
                </div>
              </th>
              <th
                className="px-6 py-3 text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider cursor-pointer hover:bg-primary-50 dark:hover:bg-primary-900/30 transition-colors"
                onClick={() => handleSort('likelihood')}
              >
                <div className="flex items-center gap-2">
                  Likelihood <SortIcon column="likelihood" />
                </div>
              </th>
              <th
                className="px-6 py-3 text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider cursor-pointer hover:bg-primary-50 dark:hover:bg-primary-900/30 transition-colors"
                onClick={() => handleSort('relevance')}
              >
                <div className="flex items-center gap-2">
                  Relevance <SortIcon column="relevance" />
                </div>
              </th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
            {paginatedData.map((row) => (
              <tr key={row.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100">{row.id}</td>
                <td className="px-6 py-4 text-sm text-gray-900 dark:text-gray-100 max-w-xs truncate" title={row.title || ''}>
                  {row.title || '-'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-3 py-1.5 text-xs font-semibold rounded-full bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-sm">
                    {row.sector || '-'}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100 font-medium">{row.country || '-'}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {row.intensity !== null ? (
                    <span className="px-3 py-1.5 text-xs font-semibold rounded-full bg-gradient-to-r from-danger-500 to-danger-600 text-white shadow-sm">
                      {row.intensity}
                    </span>
                  ) : (
                    <span className="text-gray-400 dark:text-gray-500">-</span>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {row.likelihood !== null ? (
                    <span className="px-3 py-1.5 text-xs font-semibold rounded-full bg-gradient-to-r from-warning-500 to-warning-600 text-white shadow-sm">
                      {row.likelihood}
                    </span>
                  ) : (
                    <span className="text-gray-400 dark:text-gray-500">-</span>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {row.relevance !== null ? (
                    <span className="px-3 py-1.5 text-xs font-semibold rounded-full bg-gradient-to-r from-success-500 to-success-600 text-white shadow-sm">
                      {row.relevance}
                    </span>
                  ) : (
                    <span className="text-gray-400 dark:text-gray-500">-</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 flex items-center justify-between">
          <div className="text-sm text-gray-700 dark:text-gray-300">
            Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, sortedData.length)} of {sortedData.length} results
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

