export type ChartTheme = "dark" | "light";

export type CandleChartPoint = {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
};

export type LineChartPoint = {
  time: number;
  value: number;
};