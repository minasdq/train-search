import fa from "@/app/(home)/constants/fa";
import type { SearchQuery, TrainOption } from "@/app/(home)/types";
import { stationName } from "@/app/(home)/utils/stations";
import { formatTravelDate } from "@/app/(home)/utils/travelDate";
import { formatClock, formatNumber } from "@/utils/formatter";

export const routeLabel = (query: SearchQuery) =>
  fa.results.route(
    stationName(query.from),
    stationName(query.to),
    formatTravelDate(query.date),
  );

export const countLabel = (visible: number, total: number) =>
  visible === total
    ? fa.results.count(formatNumber(total))
    : fa.results.countFiltered(formatNumber(visible), formatNumber(total));

export const departureLabel = (option: TrainOption) =>
  option.clock
    ? formatClock(option.clock.hour, option.clock.minute)
    : fa.clockUnknown;
