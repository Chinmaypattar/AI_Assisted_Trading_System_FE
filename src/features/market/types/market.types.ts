export type Candle = {
  timeframe: string;
  timestamp: string;

  open: number;
  high: number;
  low: number;
  close: number;

  volume: number;
};

export type GetCandlesParams = {
  symbol: string;
  timeframe: string;
  limit?: number;
};