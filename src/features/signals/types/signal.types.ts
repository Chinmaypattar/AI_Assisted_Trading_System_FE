export type SignalType =
  | "BUY"
  | "SELL"
  | "HOLD";

export type SignalStrength =
  | "WEAK"
  | "LOW"
  | "MEDIUM"
  | "HIGH";

export type SignalResponse = {
  symbol: string;
  timeframe: string;

  signal: SignalType;

  confidence: number;

  strength: SignalStrength;

  ema_fast: number;
  ema_slow: number;
};

export type SignalHistoryItem = {
  id: number;

  symbol: string;

  timeframe: string;

  signal:
    | "BUY"
    | "SELL"
    | "HOLD";

  confidence: number;

  strength:
    | "WEAK"
    | "LOW"
    | "MEDIUM"
    | "HIGH";

  ema_fast: number;
  ema_slow: number;

  created_at: string;
};