export interface FilterState {
  endYear: string | null;
  topic: string | null;
  sector: string | null;
  region: string | null;
  pestle: string | null;
  source: string | null;
  country: string | null;
  city: string | null;
}

export interface ChartData {
  name: string;
  value: number;
  [key: string]: string | number;
}

