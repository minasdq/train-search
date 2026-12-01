export type AvailableTrains = {
  trains: Train[];
};

export type Train = {
  id: number;
  trainNumber: number;
  providerName: string;
  departureTime: string;
  prices: PriceGroup[];
};

export type PriceGroup = {
  sellType: number;
  classes: WagonClass[];
};

export type WagonClass = {
  id: number;
  wagonName: string;
  price: number;
  capacity: number;
};

export type TrainOption = {
  id: string;
  trainId: number;
  trainNumber: number;
  trainName: string;
  className: string;
  price: number;
  departureTime: string;
  clock: { hour: number; minute: number } | null;
};

export type ResultView = {
  sortByPrice: boolean;
  afterNoon: boolean;
};

export type SearchQuery = {
  from: number;
  to: number;
  date: string;
};
