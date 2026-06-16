export type IndicatorPoint = {
  timestamp: string;
  value: number;
};

export type EMAResponse = {
  symbol: string;
  timeframe: string;
  period: number;
  data: IndicatorPoint[];
};