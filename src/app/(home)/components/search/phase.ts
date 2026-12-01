import type { SearchQuery, TrainOption } from "../../types";

export type Phase =
  | { kind: "idle" }
  | { kind: "loading"; query: SearchQuery }
  | { kind: "results"; query: SearchQuery; options: TrainOption[] }
  | { kind: "empty"; query: SearchQuery }
  | { kind: "error"; query: SearchQuery };
