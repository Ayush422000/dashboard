'use client';

import React, { useState, useEffect, useRef } from 'react';

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  onVisibilityChange?: (isVisible: boolean) => void;
  onCollapsedChange?: (isCollapsed: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onToggle, onVisibilityChange, onCollapsedChange }) => {
  const [activeItem, setActiveItem] = useState('dashboard');
  const [isCollapsed, setIsCollapsed] = useState(false); // Collapsed state (icon-only mode)
  const [isHovered, setIsHovered] = useState(false); // For hover expansion when collapsed
  const sidebarRef = useRef<HTMLElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  
  // When collapsed and hovered, show expanded view
  const isExpanded = !isCollapsed || isHovered;

  // Handle hover expansion when collapsed - this is now handled via onMouseEnter/Leave on the sidebar element

  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
    setIsHovered(false);
  };

  // Determine if sidebar should be visible (always visible on desktop when menu is open)
  const shouldShow = isOpen || true; // Always show on desktop, toggle on mobile

  // Notify parent about sidebar state changes
  useEffect(() => {
    if (onVisibilityChange) {
      // On desktop, sidebar is always visible
      onVisibilityChange(true);
    }
    // Notify parent about effective collapsed state (collapsed and not hovered)
    if (onCollapsedChange) {
      onCollapsedChange(isCollapsed && !isHovered);
    }
  }, [isCollapsed, isHovered, onVisibilityChange, onCollapsedChange]);

  const menuItems = [
    { 
      id: 'dashboard', 
      label: 'Dashboard', 
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      )
    },
  ];

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]"
          onClick={onToggle}
        />
      )}

      {/* Sidebar */}
      <aside
        ref={sidebarRef}
        className={`fixed top-0 left-0 h-screen bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 z-50 transform-gpu transition-all duration-300 ease-in-out flex flex-col ${
          isOpen ? 'translate-x-0 shadow-xl' : '-translate-x-full lg:translate-x-0'
        } ${
          isCollapsed && !isHovered ? 'lg:w-20' : 'lg:w-64'
        } w-64 border-r border-gray-200 dark:border-gray-700 group`}
        onMouseEnter={() => {
          if (isCollapsed) {
            if (timeoutRef.current) {
              clearTimeout(timeoutRef.current);
              timeoutRef.current = null;
            }
            setIsHovered(true);
          }
        }}
        onMouseLeave={() => {
          if (isCollapsed) {
            timeoutRef.current = setTimeout(() => {
              setIsHovered(false);
            }, 200);
          }
        }}
      >
        {/* Sidebar Header */}
        <div className={`flex items-center justify-between border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 flex-shrink-0 transition-all duration-300 ${
          isCollapsed ? 'px-3 py-4 lg:px-3' : 'px-6 py-5 lg:px-6'
        }`}>
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-lg bg-primary-600 dark:bg-primary-500 flex items-center justify-center shadow-sm flex-shrink-0">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <div className={`transition-all duration-300 overflow-hidden whitespace-nowrap ${
              isExpanded ? 'opacity-100 max-w-full w-auto' : 'opacity-0 max-w-0 w-0 lg:max-w-0 lg:w-0'
            }`}>
              <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
                DataVis
              </h2>
              <p className="text-xs text-gray-500 dark:text-gray-400">Analytics</p>
            </div>
          </div>
          <div className={`flex items-center gap-2 flex-shrink-0 transition-all duration-300 ${
            isCollapsed && !isHovered ? 'lg:opacity-0 lg:w-0 lg:max-w-0' : 'opacity-100 w-auto max-w-full'
          }`}>
            {/* Collapse/Toggle Button */}
            <button
              onClick={toggleCollapse}
              className="hidden lg:flex p-1.5 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 transition-colors"
              title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isCollapsed ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                )}
              </svg>
            </button>
            <button
              onClick={onToggle}
              className="lg:hidden p-1.5 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Navigation Menu - Scrollable */}
        <nav className={`flex-1 overflow-y-auto overflow-x-hidden py-6 space-y-1 transition-all duration-300 ${
          isCollapsed ? 'px-2 lg:px-2' : 'px-4 lg:px-4'
        }`}>
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveItem(item.id)}
              className={`w-full flex items-center rounded-lg transition-all duration-200 group/item relative ${
                isCollapsed && !isHovered ? 'justify-center px-2 py-3 lg:px-2' : 'gap-3 px-3 py-2.5'
              } ${
                activeItem === item.id
                  ? 'bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 shadow-sm'
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50 hover:text-gray-900 dark:hover:text-gray-100'
              }`}
              title={isCollapsed && !isHovered ? item.label : ''}
            >
              {/* Active indicator */}
              {activeItem === item.id && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary-600 dark:bg-primary-400 rounded-r-full"></div>
              )}
              
              {/* Icon */}
              <span className={`flex-shrink-0 transition-colors ${
                activeItem === item.id 
                  ? 'text-primary-600 dark:text-primary-400' 
                  : 'text-gray-400 dark:text-gray-500 group-hover:text-gray-600 dark:group-hover:text-gray-300'
              }`}>
                {item.icon}
              </span>
              
              {/* Label - Show when expanded or hovered */}
              <span className={`font-medium text-sm transition-all duration-300 whitespace-nowrap overflow-hidden ${
                isExpanded 
                  ? 'opacity-100 translate-x-0 max-w-full w-auto' 
                  : 'opacity-0 -translate-x-4 max-w-0 w-0 lg:max-w-0 lg:w-0'
              }`}>
                {item.label}
              </span>
              
              {/* Tooltip for collapsed state - shows on individual menu item hover */}
              {isCollapsed && !isHovered && (
                <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 dark:bg-gray-700 text-white text-xs rounded shadow-lg opacity-0 group-hover/item:opacity-100 pointer-events-none transition-opacity duration-200 whitespace-nowrap z-50">
                  {item.label}
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1 w-2 h-2 bg-gray-900 dark:bg-gray-700 rotate-45"></div>
                </div>
              )}
            </button>
          ))}
        </nav>

        {/* Stats Section - Hide when collapsed */}
        {isExpanded && (
          <div className={`border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 flex-shrink-0 transition-all duration-300 ${
            isCollapsed ? 'p-2 lg:p-2' : 'p-4 lg:p-4'
          }`}>
            <div className="bg-gradient-to-br from-primary-50 to-purple-50 dark:from-primary-900/20 dark:to-purple-900/20 rounded-lg p-4 border border-primary-100 dark:border-primary-800">
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-2 font-medium">Quick Stats</p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-gray-800 dark:text-gray-100">312</span>
                <span className="text-xs text-green-600 dark:text-green-400 font-semibold bg-green-100 dark:bg-green-900/30 px-2 py-1 rounded-full">↑ 12%</span>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Total Records</p>
            </div>
          </div>
        )}

      </aside>

      {/* Mobile Menu Button */}
      <button
        onClick={onToggle}
        className={`lg:hidden fixed top-4 left-4 z-50 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 p-2.5 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors ${
          isOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
      
    </>
  );
};

