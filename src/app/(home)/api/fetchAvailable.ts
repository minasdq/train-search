import { api } from "@/utils/api";
import type { AvailableTrains, SearchQuery } from "../types";

export const fetchAvailable = async (
  query: SearchQuery,
  signal: AbortSignal,
) => {
  const { data } = await api.get<AvailableTrains>("", {
    signal,
    params: {
      from: query.from,
      to: query.to,
      date: query.date,
      disableCache: "true",
    },
  });

  return data;
};
