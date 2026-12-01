export const STATIONS = [
  { id: 1, name: "تهران" },
  { id: 21, name: "اصفهان" },
  { id: 117, name: "همدان" },
  { id: 161, name: "قم" },
  { id: 165, name: "کرج" },
  { id: 167, name: "کرمان" },
  { id: 191, name: "مشهد" },
  { id: 219, name: "یزد" },
  { id: 255, name: "شیراز" },
] as const;

export const TRAVEL_DATES = [
  "2026-11-19",
  "2026-11-26",
  "2026-12-03",
  "2026-12-10",
  "2026-12-17",
] as const;

export const DEFAULT_QUERY = {
  from: 1,
  to: 191,
  date: "2026-11-26",
};
