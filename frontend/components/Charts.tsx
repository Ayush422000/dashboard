"use client";

import React, { useMemo } from "react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  Area,
  AreaChart,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { FilterState } from "@/lib/types";
import { DataRow } from "@/lib/api";

interface ChartsProps {
  data: DataRow[];
  filters: FilterState;
}

const COLORS = [
  "#3b82f6",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#a855f7",
  "#ec4899",
  "#06b6d4",
  "#f97316",
];
const GRADIENT_COLORS = [
  { start: "#3b82f6", end: "#60a5fa" }, // Blue
  { start: "#10b981", end: "#34d399" }, // Green
  { start: "#f59e0b", end: "#fbbf24" }, // Amber
  { start: "#ef4444", end: "#f87171" }, // Red
  { start: "#a855f7", end: "#c084fc" }, // Purple
  { start: "#ec4899", end: "#f472b6" }, // Pink
  { start: "#06b6d4", end: "#22d3ee" }, // Cyan
  { start: "#f97316", end: "#fb923c" }, // Orange
];

export const Charts: React.FC<ChartsProps> = ({ data, filters }) => {
  const filteredData = useMemo(() => {
    return data.filter((row) => {
      if (filters.endYear && row.end_year !== parseInt(filters.endYear))
        return false;
      if (filters.topic && row.topic !== filters.topic) return false;
      if (filters.sector && row.sector !== filters.sector) return false;
      if (filters.region && row.region !== filters.region) return false;
      if (filters.pestle && row.pestle !== filters.pestle) return false;
      if (filters.source && row.source !== filters.source) return false;
      if (filters.country && row.country !== filters.country) return false;
      return true;
    });
  }, [data, filters]);

  // Intensity by Sector
  const intensityBySector = useMemo(() => {
    const sectorMap = new Map<string, { total: number; count: number }>();
    filteredData.forEach((row) => {
      if (row.sector && row.intensity !== null) {
        const existing = sectorMap.get(row.sector) || { total: 0, count: 0 };
        sectorMap.set(row.sector, {
          total: existing.total + row.intensity,
          count: existing.count + 1,
        });
      }
    });
    return Array.from(sectorMap.entries())
      .map(([sector, { total, count }]) => ({
        name: sector,
        value: Math.round(total / count),
      }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 10);
  }, [filteredData]);

  // Likelihood Distribution
  const likelihoodDistribution = useMemo(() => {
    const likelihoodMap = new Map<number, number>();
    filteredData.forEach((row) => {
      if (row.likelihood !== null) {
        likelihoodMap.set(
          row.likelihood,
          (likelihoodMap.get(row.likelihood) || 0) + 1
        );
      }
    });
    return Array.from(likelihoodMap.entries())
      .map(([likelihood, count]) => ({
        name: `Likelihood ${likelihood}`,
        value: count,
      }))
      .sort(
        (a, b) =>
          parseInt(a.name.split(" ")[1]) - parseInt(b.name.split(" ")[1])
      );
  }, [filteredData]);

  // Relevance by Country
  const relevanceByCountry = useMemo(() => {
    const countryMap = new Map<string, { total: number; count: number }>();
    filteredData.forEach((row) => {
      if (row.country && row.relevance !== null) {
        const existing = countryMap.get(row.country) || { total: 0, count: 0 };
        countryMap.set(row.country, {
          total: existing.total + row.relevance,
          count: existing.count + 1,
        });
      }
    });
    return Array.from(countryMap.entries())
      .map(([country, { total, count }]) => ({
        name: country.length > 15 ? country.substring(0, 15) + "..." : country,
        value: Math.round((total / count) * 10) / 10,
        fullName: country,
      }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 10);
  }, [filteredData]);

  // Year Distribution
  const yearDistribution = useMemo(() => {
    const yearMap = new Map<number, number>();
    filteredData.forEach((row) => {
      if (row.end_year !== null) {
        yearMap.set(row.end_year, (yearMap.get(row.end_year) || 0) + 1);
      }
    });
    return Array.from(yearMap.entries())
      .map(([year, count]) => ({ name: String(year), value: count }))
      .sort((a, b) => parseInt(a.name) - parseInt(b.name));
  }, [filteredData]);

  // Topic Distribution
  const topicDistribution = useMemo(() => {
    const topicMap = new Map<string, number>();
    filteredData.forEach((row) => {
      if (row.topic) {
        topicMap.set(row.topic, (topicMap.get(row.topic) || 0) + 1);
      }
    });
    return Array.from(topicMap.entries())
      .map(([topic, count]) => ({ name: topic, value: count }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 8);
  }, [filteredData]);

  // Region Distribution
  const regionDistribution = useMemo(() => {
    const regionMap = new Map<string, number>();
    filteredData.forEach((row) => {
      if (row.region) {
        regionMap.set(row.region, (regionMap.get(row.region) || 0) + 1);
      }
    });
    return Array.from(regionMap.entries())
      .map(([region, count]) => ({ name: region, value: count }))
      .sort((a, b) => b.value - a.value);
  }, [filteredData]);

  const ChartCard: React.FC<{
    title: string;
    children: React.ReactElement;
    className?: string;
    description?: string;
  }> = ({ title, children, className = "", description }) => (
    <div
      className={`bg-white dark:bg-gray-800 rounded-xl border-2 border-gray-100 dark:border-gray-700 shadow-card dark:shadow-gray-900/50 hover:shadow-card-hover transition-all hover:border-primary-200 dark:hover:border-primary-700 w-full overflow-hidden ${className}`}
    >
      <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-700 bg-gradient-to-r from-gray-50 to-white dark:from-gray-800 dark:to-gray-800">
        <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">
          {title}
        </h3>
        {description && (
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            {description}
          </p>
        )}
      </div>
      <div className="p-6 bg-gradient-to-br from-white to-gray-50/30 dark:from-gray-800 dark:to-gray-800/50 w-full">
        <ResponsiveContainer width="100%" height={320}>
          {children}
        </ResponsiveContainer>
      </div>
    </div>
  );

  return (
    <div className="space-y-6 w-full">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full">
        <ChartCard
          title="Average Intensity by Sector"
          description="Distribution of intensity across different sectors"
        >
          <BarChart data={intensityBySector}>
            <defs>
              <linearGradient
                id="intensityGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#ef4444" stopOpacity={1} />
                <stop offset="50%" stopColor="#f87171" stopOpacity={0.8} />
                <stop offset="100%" stopColor="#fca5a5" stopOpacity={0.4} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e9ecef" />
            <XAxis
              dataKey="name"
              angle={-45}
              textAnchor="end"
              height={100}
              tick={{ fill: "#6c757d", fontSize: 12 }}
            />
            <YAxis tick={{ fill: "#6c757d", fontSize: 12 }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #dee2e6",
                borderRadius: "8px",
                boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
              }}
            />
            <Bar
              dataKey="value"
              fill="url(#intensityGradient)"
              radius={[8, 8, 0, 0]}
              stroke="#dc2626"
              strokeWidth={1}
            />
          </BarChart>
        </ChartCard>

        <ChartCard
          title="Likelihood Distribution"
          description="Percentage breakdown of likelihood values"
        >
          <PieChart>
            <Pie
              data={likelihoodDistribution}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${(percent * 100).toFixed(0)}%`}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
            >
              {likelihoodDistribution.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                  stroke="#fff"
                  strokeWidth={3}
                  style={{ filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.1))" }}
                />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #dee2e6",
                borderRadius: "8px",
                boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
              }}
            />
            <Legend
              wrapperStyle={{ paddingTop: "20px" }}
              formatter={(value) => (
                <span style={{ color: "#495057", fontSize: "12px" }}>
                  {value}
                </span>
              )}
            />
          </PieChart>
        </ChartCard>

        <ChartCard
          title="Average Relevance by Country"
          description="Top 10 countries by average relevance score"
        >
          <BarChart data={relevanceByCountry}>
            <defs>
              <linearGradient
                id="relevanceGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#10b981" stopOpacity={1} />
                <stop offset="50%" stopColor="#34d399" stopOpacity={0.8} />
                <stop offset="100%" stopColor="#6ee7b7" stopOpacity={0.4} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e9ecef" />
            <XAxis
              dataKey="name"
              angle={-45}
              textAnchor="end"
              height={100}
              tick={{ fill: "#6c757d", fontSize: 12 }}
            />
            <YAxis tick={{ fill: "#6c757d", fontSize: 12 }} />
            <Tooltip
              formatter={(value: number, name: string, props: any) => [
                value,
                props.payload.fullName || name,
              ]}
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #dee2e6",
                borderRadius: "8px",
                boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
              }}
            />
            <Bar
              dataKey="value"
              fill="url(#relevanceGradient)"
              radius={[8, 8, 0, 0]}
              stroke="#059669"
              strokeWidth={1}
            />
          </BarChart>
        </ChartCard>

        <ChartCard
          title="Year Distribution"
          description="Trend of records across different years"
        >
          <AreaChart data={yearDistribution}>
            <defs>
              <linearGradient id="yearGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.6} />
                <stop offset="50%" stopColor="#fbbf24" stopOpacity={0.4} />
                <stop offset="100%" stopColor="#fde68a" stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e9ecef" />
            <XAxis dataKey="name" tick={{ fill: "#6c757d", fontSize: 12 }} />
            <YAxis tick={{ fill: "#6c757d", fontSize: 12 }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #dee2e6",
                borderRadius: "8px",
                boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
              }}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#f59e0b"
              strokeWidth={3}
              fill="url(#yearGradient)"
              dot={{ fill: "#f59e0b", r: 5, strokeWidth: 2, stroke: "#fff" }}
              activeDot={{
                r: 7,
                fill: "#f59e0b",
                stroke: "#fff",
                strokeWidth: 2,
              }}
            />
          </AreaChart>
        </ChartCard>

        <ChartCard
          title="Topic Distribution"
          description="Top 8 topics by record count"
          className="lg:col-span-2"
        >
          <BarChart data={topicDistribution} layout="vertical">
            <defs>
              <linearGradient id="topicGradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#a855f7" stopOpacity={1} />
                <stop offset="50%" stopColor="#c084fc" stopOpacity={0.8} />
                <stop offset="100%" stopColor="#d8b4fe" stopOpacity={0.4} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e9ecef" />
            <XAxis type="number" tick={{ fill: "#6c757d", fontSize: 12 }} />
            <YAxis
              dataKey="name"
              type="category"
              width={150}
              tick={{ fill: "#6c757d", fontSize: 12 }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #dee2e6",
                borderRadius: "8px",
                boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
              }}
            />
            <Bar
              dataKey="value"
              fill="url(#topicGradient)"
              radius={[0, 8, 8, 0]}
              stroke="#9333ea"
              strokeWidth={1}
            />
          </BarChart>
        </ChartCard>

        <ChartCard
          title="Region Distribution"
          description="Distribution of records across regions"
          className="lg:col-span-2"
        >
          <BarChart data={regionDistribution}>
            <defs>
              <linearGradient id="regionGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ec4899" stopOpacity={1} />
                <stop offset="50%" stopColor="#f472b6" stopOpacity={0.8} />
                <stop offset="100%" stopColor="#f9a8d4" stopOpacity={0.4} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e9ecef" />
            <XAxis
              dataKey="name"
              angle={-45}
              textAnchor="end"
              height={100}
              tick={{ fill: "#6c757d", fontSize: 12 }}
            />
            <YAxis tick={{ fill: "#6c757d", fontSize: 12 }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #dee2e6",
                borderRadius: "8px",
                boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
              }}
            />
            <Bar
              dataKey="value"
              fill="url(#regionGradient)"
              radius={[8, 8, 0, 0]}
              stroke="#db2777"
              strokeWidth={1}
            />
          </BarChart>
        </ChartCard>
      </div>
    </div>
  );
};
