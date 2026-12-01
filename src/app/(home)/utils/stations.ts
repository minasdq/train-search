import { STATIONS, TRAVEL_DATES } from "../constants/stations";
import type { SearchQuery } from "../types";

const stationIds = new Set<number>(STATIONS.map((station) => station.id));
const travelDates = new Set<string>(TRAVEL_DATES);

export const stationName = (id: number) =>
  STATIONS.find((station) => station.id === id)?.name ?? String(id);

export const isKnownQuery = (query: SearchQuery) =>
  stationIds.has(query.from) &&
  stationIds.has(query.to) &&
  query.from !== query.to &&
  travelDates.has(query.date);
