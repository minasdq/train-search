"use client";

import { useRef, useState } from "react";
import { fetchAvailable } from "../../api/fetchAvailable";
import { DEFAULT_QUERY } from "../../constants/stations";
import type { SearchQuery } from "../../types";
import { isKnownQuery } from "../../utils/stations";
import { toTrainOptions } from "../../utils/trainOptions";
import type { Phase } from "./phase";

const useTrainSearch = () => {
  const [query, setQuery] = useState<SearchQuery>(DEFAULT_QUERY);
  const [phase, setPhase] = useState<Phase>({ kind: "idle" });
  const request = useRef<AbortController | null>(null);

  const setFrom = (from: number) =>
    setQuery((current) => ({ ...current, from }));

  const setTo = (to: number) => setQuery((current) => ({ ...current, to }));

  const setDate = (date: string) =>
    setQuery((current) => ({ ...current, date }));

  const swapPlaces = () =>
    setQuery((current) => ({ ...current, from: current.to, to: current.from }));

  const search = async () => {
    if (!isKnownQuery(query)) return;

    request.current?.abort();
    const controller = new AbortController();
    request.current = controller;
    setPhase({ kind: "loading", query });

    try {
      const response = await fetchAvailable(query, controller.signal);
      if (request.current !== controller) return;

      const options = toTrainOptions(response);
      setPhase(
        options.length === 0
          ? { kind: "empty", query }
          : { kind: "results", query, options },
      );
    } catch {
      if (request.current !== controller) return;
      setPhase({ kind: "error", query });
    }
  };

  return { query, phase, setFrom, setTo, setDate, swapPlaces, search };
};

export default useTrainSearch;
