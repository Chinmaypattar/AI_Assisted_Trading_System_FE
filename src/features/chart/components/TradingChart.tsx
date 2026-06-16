"use client";

import {
  CandlestickSeries,
  ColorType,
  createChart,
  IChartApi,
  ISeriesApi,
  LineSeries,
} from "lightweight-charts";

import { useEffect, useRef } from "react";

import {
  CandleChartPoint,
  LineChartPoint,
} from "../types/chart.types";

type Props = {
  candles: CandleChartPoint[];
  ema20: LineChartPoint[];
  ema50: LineChartPoint[];
};

export function TradingChart({
  candles,
  ema20,
  ema50,
}: Props) {
  const containerRef =
    useRef<HTMLDivElement | null>(null);

  const chartRef =
    useRef<IChartApi | null>(null);

  const candleSeriesRef =
    useRef<ISeriesApi<"Candlestick"> | null>(
      null
    );

  const ema20SeriesRef =
    useRef<ISeriesApi<"Line"> | null>(
      null
    );

  const ema50SeriesRef =
    useRef<ISeriesApi<"Line"> | null>(
      null
    );

  const hasFitContentRef =
    useRef(false);

  /**
   * Create chart ONCE
   */
  useEffect(() => {
    if (!containerRef.current) return;

    const chart = createChart(
      containerRef.current,
      {
        width:
          containerRef.current.clientWidth,

        height: 600,

        layout: {
          background: {
            type: ColorType.Solid,
            color: "#09090b",
          },

          textColor: "#d4d4d8",
        },

        grid: {
          vertLines: {
            color: "#27272a",
          },

          horzLines: {
            color: "#27272a",
          },
        },

        crosshair: {
          vertLine: {
            color: "#52525b",
          },

          horzLine: {
            color: "#52525b",
          },
        },
      }
    );

    const candleSeries =
      chart.addSeries(
        CandlestickSeries
      );

    const ema20Series =
      chart.addSeries(LineSeries, {
        color: "#3b82f6",
        lineWidth: 2,
        title: "EMA 20",
      });

    const ema50Series =
      chart.addSeries(LineSeries, {
        color: "#f59e0b",
        lineWidth: 2,
        title: "EMA 50",
      });

    chartRef.current = chart;

    candleSeriesRef.current =
      candleSeries;

    ema20SeriesRef.current =
      ema20Series;

    ema50SeriesRef.current =
      ema50Series;

    const handleResize = () => {
      if (!containerRef.current) return;

      chart.applyOptions({
        width:
          containerRef.current.clientWidth,
      });
    };

    window.addEventListener(
      "resize",
      handleResize
    );

    return () => {
      window.removeEventListener(
        "resize",
        handleResize
      );

      chart.remove();
    };
  }, []);

  /**
   * Update series data ONLY
   */
  useEffect(() => {
    if (
      !candleSeriesRef.current ||
      !ema20SeriesRef.current ||
      !ema50SeriesRef.current
    ) {
      return;
    }

    candleSeriesRef.current.setData(
      candles
    );

    ema20SeriesRef.current.setData(
      ema20
    );

    ema50SeriesRef.current.setData(
      ema50
    );

    if (
      chartRef.current &&
      !hasFitContentRef.current &&
      candles.length > 0
    ) {
      chartRef.current
        .timeScale()
        .fitContent();

      hasFitContentRef.current = true;
    }
  }, [
    candles,
    ema20,
    ema50,
  ]);

  return (
   <div
    ref={containerRef}
    className="h-full w-full"
  />
  );
}