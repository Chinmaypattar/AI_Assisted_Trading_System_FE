import { apiClient } from "@/src/shared/api/axios";
import { EMAResponse } from "../types/indicator.types";

export async function getEMA(
  symbol: string,
  timeframe: string,
  period: number
): Promise<EMAResponse> {
  const response = await apiClient.get(
    "/indicators/ema",
    {
      params: {
        symbol,
        timeframe,
        period,
      },
    }
  );

  return response.data;
}