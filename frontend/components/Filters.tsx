'use client';

import React from 'react';
import { FilterState } from '@/lib/types';
import { DataRow } from '@/lib/api';

interface FiltersProps {
  filters: FilterState;
  data: DataRow[];
  onFilterChange: (filters: FilterState) => void;
}

export const Filters: React.FC<FiltersProps> = ({ filters, data, onFilterChange }) => {
  const updateFilter = (key: keyof FilterState, value: string) => {
    onFilterChange({
      ...filters,
      [key]: value === 'all' ? null : value,
    });
  };

  const getUniqueValues = (key: keyof DataRow): string[] => {
    const values = data
      .map((row) => row[key])
      .filter((value): value is string => value !== null && value !== '')
      .map((value) => String(value));
    return Array.from(new Set(values)).sort();
  };

  const getUniqueNumbers = (key: keyof DataRow): number[] => {
    const values = data
      .map((row) => row[key])
      .filter((value): value is number => value !== null && typeof value === 'number')
      .filter((value) => !isNaN(value));
    return Array.from(new Set(values)).sort((a, b) => a - b);
  };

  const FilterSelect: React.FC<{
    label: string;
    key: keyof FilterState;
    options: (string | number)[];
  }> = ({ label, key: filterKey, options }) => (
    <div className="flex flex-col">
      <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">{label}</label>
      <select
        value={filters[filterKey] || 'all'}
        onChange={(e) => updateFilter(filterKey, e.target.value)}
        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 dark:focus:ring-primary-400 focus:border-primary-500 dark:focus:border-primary-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm transition-colors hover:border-gray-400 dark:hover:border-gray-500"
      >
        <option value="all">All {label}</option>
        {options.map((option) => (
          <option key={option} value={String(option)}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border-2 border-gray-100 dark:border-gray-700 shadow-card dark:shadow-gray-900/50 mb-6">
      <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-700 bg-gradient-to-r from-primary-50 via-purple-50 to-pink-50 dark:from-primary-900/20 dark:via-purple-900/20 dark:to-pink-900/20">
        <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">Filters</h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Filter data by different criteria</p>
      </div>
      <div className="p-6 w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 w-full">
        <FilterSelect
          label="End Year"
          key="endYear"
          options={getUniqueNumbers('end_year')}
        />
        <FilterSelect
          label="Topic"
          key="topic"
          options={getUniqueValues('topic')}
        />
        <FilterSelect
          label="Sector"
          key="sector"
          options={getUniqueValues('sector')}
        />
        <FilterSelect
          label="Region"
          key="region"
          options={getUniqueValues('region')}
        />
        <FilterSelect
          label="PEST"
          key="pestle"
          options={getUniqueValues('pestle')}
        />
        <FilterSelect
          label="Source"
          key="source"
          options={getUniqueValues('source')}
        />
        <FilterSelect
          label="Country"
          key="country"
          options={getUniqueValues('country')}
        />
        <div className="flex items-end">
          <button
            onClick={() => onFilterChange({
              endYear: null,
              topic: null,
              sector: null,
              region: null,
              pestle: null,
              source: null,
              country: null,
              city: null,
            })}
            className="w-full px-4 py-2.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors text-sm font-medium border border-gray-300 dark:border-gray-600"
          >
            Clear All Filters
          </button>
        </div>
      </div>
      </div>
    </div>
  );
};

