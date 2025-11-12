import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

// Health check function
export const checkBackendHealth = async (): Promise<boolean> => {
  try {
    const response = await axios.get(`${API_BASE_URL}/health`, {
      timeout: 5000,
    });
    return response.status === 200;
  } catch (error) {
    console.error('[API] Health check failed:', error);
    return false;
  }
};

export interface DataRow {
  id: number;
  end_year: number | null;
  intensity: number | null;
  sector: string | null;
  topic: string | null;
  insight: string | null;
  url: string | null;
  region: string | null;
  start_year: number | null;
  impact: number | null;
  added: string | null;
  published: string | null;
  country: string | null;
  relevance: number | null;
  pestle: string | null;
  source: string | null;
  title: string | null;
  likelihood: number | null;
}

export interface ApiResponse {
  table: string;
  count: number;
  rows: DataRow[];
}

export const fetchData = async (limit: number = 100): Promise<DataRow[]> => {
  const url = `${API_BASE_URL}/tables/visualisation_table?limit=${limit}`;
  console.log(`[API] Fetching data from: ${url}`);
  
  try {
    const startTime = Date.now();
    const response = await axios.get<ApiResponse>(
      url,
      {
        timeout: 20000, // 20 second timeout
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        validateStatus: (status) => status < 500, // Don't throw on 4xx errors
      }
    );
    
    const duration = Date.now() - startTime;
    console.log(`[API] Data fetched successfully in ${duration}ms. Received ${response.data.rows?.length || 0} rows`);
    
    if (response.status !== 200) {
      throw new Error(`Server returned status ${response.status}: ${response.statusText}`);
    }
    
    if (!response.data || !response.data.rows) {
      throw new Error('Invalid response format: missing data or rows');
    }
    
    return response.data.rows;
  } catch (error) {
    console.error('[API] Error details:', error);
    
    if (axios.isAxiosError(error)) {
      if (error.code === 'ECONNABORTED' || error.message.includes('timeout')) {
        throw new Error('Request timeout: The server took too long to respond. Please check if the backend is running and try again.');
      } else if (error.code === 'ECONNREFUSED' || error.code === 'ERR_NETWORK') {
        throw new Error('Connection failed: Cannot reach the backend server. Please ensure the backend API is running on http://localhost:8000');
      } else if (error.response) {
        const status = error.response.status;
        const statusText = error.response.statusText;
        const message = error.response.data?.detail || error.response.data?.message || statusText;
        throw new Error(`Server error (${status}): ${message}`);
      } else if (error.request) {
        console.error('[API] Request was made but no response received:', error.request);
        throw new Error('No response from server: The request was sent but the server did not respond. Check if the backend is running.');
      }
    }
    
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred while fetching data';
    console.error('[API] Unexpected error:', errorMessage);
    throw new Error(errorMessage);
  }
};

export const getUniqueValues = (data: DataRow[], key: keyof DataRow): string[] => {
  const values = data
    .map((row) => row[key])
    .filter((value): value is string => value !== null && value !== '')
    .map((value) => String(value));
  return Array.from(new Set(values)).sort();
};

export const getUniqueNumbers = (data: DataRow[], key: keyof DataRow): number[] => {
  const values = data
    .map((row) => row[key])
    .filter((value): value is number => value !== null && typeof value === 'number')
    .filter((value) => !isNaN(value));
  return Array.from(new Set(values)).sort((a, b) => a - b);
};

