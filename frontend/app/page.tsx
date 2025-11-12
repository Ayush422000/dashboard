'use client';

import React, { useState, useEffect } from 'react';
import { fetchData, DataRow, checkBackendHealth } from '@/lib/api';
import { FilterState } from '@/lib/types';
import { Filters } from '@/components/Filters';
import { Charts } from '@/components/Charts';
import { StatsCards } from '@/components/StatsCards';
import { DataTable } from '@/components/DataTable';
import { Sidebar } from '@/components/Sidebar';
import { useTheme } from '@/contexts/ThemeContext';

export default function Dashboard() {
  const { isDarkMode, toggleDarkMode } = useTheme();
  const [data, setData] = useState<DataRow[]>([]);
  const [filteredData, setFilteredData] = useState<DataRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [loadingProgress, setLoadingProgress] = useState<string>('Initializing...');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [sidebarVisible, setSidebarVisible] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    endYear: null,
    topic: null,
    sector: null,
    region: null,
    pestle: null,
    source: null,
    country: null,
    city: null,
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);
        setLoadingProgress('Connecting to server...');
        console.log('[Dashboard] Starting data fetch...');
        
        // Test connection first
        setLoadingProgress('Testing connection...');
        const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
        console.log('[Dashboard] API URL:', API_URL);
        
        // Health check
        const isHealthy = await checkBackendHealth();
        if (!isHealthy) {
          throw new Error('Backend health check failed. Please ensure the backend API is running on http://localhost:8000');
        }
        console.log('[Dashboard] Backend health check passed');
        
        setLoadingProgress('Fetching data...');
        // Start with a smaller limit for faster initial load
        const fetchedData = await fetchData(100);
        console.log('[Dashboard] Data loaded successfully:', fetchedData.length, 'rows');
        
        setLoadingProgress('Processing data...');
        setData(fetchedData);
        setFilteredData(fetchedData);
        console.log('[Dashboard] State updated');
        setLoadingProgress('Complete!');
      } catch (err) {
        console.error('[Dashboard] Error loading data:', err);
        const errorMessage = err instanceof Error ? err.message : 'Failed to load data. Please make sure the backend API is running on http://localhost:8000';
        setError(errorMessage);
        setLoadingProgress('Error occurred');
      } finally {
        setLoading(false);
        console.log('[Dashboard] Loading complete');
      }
    };

    loadData();
  }, []);

  useEffect(() => {
    let filtered = [...data];

    if (filters.endYear) {
      filtered = filtered.filter((row) => row.end_year === parseInt(filters.endYear!));
    }
    if (filters.topic) {
      filtered = filtered.filter((row) => row.topic === filters.topic);
    }
    if (filters.sector) {
      filtered = filtered.filter((row) => row.sector === filters.sector);
    }
    if (filters.region) {
      filtered = filtered.filter((row) => row.region === filters.region);
    }
    if (filters.pestle) {
      filtered = filtered.filter((row) => row.pestle === filters.pestle);
    }
    if (filters.source) {
      filtered = filtered.filter((row) => row.source === filters.source);
    }
    if (filters.country) {
      filtered = filtered.filter((row) => row.country === filters.country);
    }

    setFilteredData(filtered);
  }, [filters, data]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center max-w-md px-4">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-primary-200 dark:border-primary-800 border-t-primary-600 dark:border-t-primary-400 mb-6"></div>
          <p className="text-gray-700 dark:text-gray-200 text-xl font-semibold mb-2">Loading data...</p>
          <p className="text-gray-500 dark:text-gray-400 text-sm mb-2">{loadingProgress}</p>
          <div className="w-64 h-1 bg-gray-200 dark:bg-gray-700 rounded-full mx-auto mt-4 overflow-hidden">
            <div className="h-full bg-primary-600 dark:bg-primary-400 rounded-full animate-pulse" style={{ width: '60%' }}></div>
          </div>
          <div className="mt-6 space-y-2">
            <p className="text-xs text-gray-400 dark:text-gray-500">If this takes too long, please check:</p>
            <ul className="text-xs text-gray-400 dark:text-gray-500 text-left space-y-1 max-w-sm mx-auto">
              <li>• Backend API is running: <code className="bg-gray-100 dark:bg-gray-800 px-1 rounded">http://localhost:8000</code></li>
              <li>• Check browser console (F12) for detailed errors</li>
              <li>• Verify backend has valid Supabase credentials</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4">
        <div className="bg-white dark:bg-gray-800 p-8 rounded-xl border border-gray-200 dark:border-gray-700 shadow-lg max-w-lg w-full">
          <div className="text-danger-500 dark:text-danger-400 text-5xl mb-4 text-center">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4 text-center">Error Loading Data</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6 text-center text-sm leading-relaxed">{error}</p>
          <div className="space-y-3">
            <button
              onClick={() => window.location.reload()}
              className="w-full bg-primary-600 dark:bg-primary-500 text-white py-3 px-4 rounded-lg hover:bg-primary-700 dark:hover:bg-primary-600 transition-colors font-medium"
            >
              Retry Connection
            </button>
            <div className="text-xs text-gray-500 dark:text-gray-400 text-center space-y-1">
              <p className="font-semibold">Troubleshooting steps:</p>
              <ol className="list-decimal list-inside space-y-1 text-left max-w-sm mx-auto">
                <li>Start the backend: <code className="bg-gray-100 dark:bg-gray-700 px-1 rounded">cd backend && python read_supabase.py</code></li>
                <li>Check backend is running on port 8000</li>
                <li>Verify Supabase credentials in backend/.env.local</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex overflow-hidden">
      {/* Sidebar */}
      <Sidebar 
        isOpen={sidebarOpen} 
        onToggle={() => setSidebarOpen(!sidebarOpen)} 
        onVisibilityChange={(isVisible) => setSidebarVisible(isVisible)}
        onCollapsedChange={(isCollapsed) => setSidebarCollapsed(isCollapsed)}
      />

      {/* Main Content Area */}
      <div className={`flex-1 min-w-0 overflow-y-auto overflow-x-hidden h-screen transform-gpu transition-all duration-300 ease-in-out ${
        sidebarVisible 
          ? sidebarCollapsed 
            ? 'lg:pl-20' 
            : 'lg:pl-64'
          : 'lg:pl-0'
      }`}
      >
        {/* Header */}
        <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-10">
          <div className="w-full px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-semibold text-gray-800 dark:text-gray-100">Analytics Dashboard</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                  Data visualization and insights
                </p>
              </div>
              <div className="flex items-center gap-4">
                {/* Dark Mode Toggle */}
                <button
                  onClick={toggleDarkMode}
                  className="p-2.5 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-600 dark:text-gray-300 transition-colors"
                  title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
                >
                  {isDarkMode ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                    </svg>
                  )}
                </button>
                <div className="text-right bg-gradient-to-r from-primary-50 to-purple-50 dark:from-primary-900/20 dark:to-purple-900/20 rounded-lg px-4 py-2.5 border border-primary-100 dark:border-primary-800">
                  <div className="text-xl font-bold text-primary-600 dark:text-primary-400">{filteredData.length}</div>
                  <div className="text-xs text-gray-600 dark:text-gray-400 font-medium">Total Records</div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="w-full px-4 sm:px-6 lg:px-8 py-6 transform-gpu max-w-full bg-gray-50 dark:bg-gray-900">
          {/* Statistics Cards */}
          <StatsCards data={filteredData} />

          {/* Filters */}
          <Filters filters={filters} data={data} onFilterChange={setFilters} />

          {/* Charts */}
          <div className="mb-6">
            <Charts data={filteredData} filters={filters} />
          </div>

          {/* Data Table */}
          <div className="mb-6">
            <DataTable data={filteredData} />
          </div>

          {/* Footer */}
          <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-8">
            <div className="w-full px-4 sm:px-6 lg:px-8 py-4">
              <p className="text-center text-gray-600 dark:text-gray-400 text-sm">
                Data Visualization Dashboard © {new Date().getFullYear()}
              </p>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}

