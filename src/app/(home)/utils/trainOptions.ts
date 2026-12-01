import { readClock } from "@/utils/time";
import type {
  AvailableTrains,
  ResultView,
  Train,
  TrainOption,
  WagonClass,
} from "../types";

const LISTED_SELL_TYPE = 1;
const AFTERNOON_FROM_HOUR = 12;

const bookableWagons = (train: Train) =>
  train.prices
    .filter((group) => group.sellType === LISTED_SELL_TYPE)
    .flatMap((group) => group.classes)
    .filter((wagon) => wagon.capacity > 0);

const toOption = (
  train: Train,
  wagon: WagonClass,
  index: number,
): TrainOption => ({
  id: `${train.id}:${wagon.id}:${index}`,
  trainId: train.id,
  trainNumber: train.trainNumber,
  trainName: train.providerName.trim(),
  className: wagon.wagonName.trim(),
  price: wagon.price,
  departureTime: train.departureTime,
  clock: readClock(train.departureTime),
});

export const toTrainOptions = (response: AvailableTrains): TrainOption[] =>
  response.trains
    .flatMap((train) =>
      bookableWagons(train).map((wagon) => ({ train, wagon })),
    )
    .map(({ train, wagon }, index) => toOption(train, wagon, index));

const leavesAfterNoon = (option: TrainOption) =>
  option.clock !== null && option.clock.hour >= AFTERNOON_FROM_HOUR;

export const applyResultView = (
  options: readonly TrainOption[],
  view: ResultView,
) => {
  const filtered = view.afterNoon ? options.filter(leavesAfterNoon) : options;
  if (!view.sortByPrice) return filtered;

  return filtered.toSorted((left, right) => left.price - right.price);
};
