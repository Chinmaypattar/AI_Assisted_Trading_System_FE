
import { apiClient } from "@/src/shared/api/axios";
import {
  Candle,
  GetCandlesParams,
} from "../types/market.types";

export async function getCandles(
  params: GetCandlesParams
): Promise<Candle[]> {
  const response = await apiClient.get(
    "/market-data/candles",
    {
      params,
    }
  );

  return response.data;
}