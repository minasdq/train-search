import fa from "@/app/(home)/constants/fa";
import type { TrainOption } from "@/app/(home)/types";
import { formatNumber } from "@/utils/formatter";
import { departureLabel } from "./labels";

type TrainRowProps = {
  option: TrainOption;
};

const TrainRow = ({ option }: TrainRowProps) => (
  <li className="grid grid-cols-[auto_minmax(12rem,1fr)_auto] items-center gap-x-4 gap-y-1 border-b border-line px-4 py-3.5 last:border-b-0 sm:grid-cols-[5.5rem_minmax(22rem,1fr)_auto] sm:gap-x-8 sm:py-4">
    <time
      className="col-start-1 row-start-1 text-[1.375rem] leading-none font-semibold tracking-tight text-accent tabular-nums"
      dateTime={option.departureTime}
    >
      {departureLabel(option)}
    </time>
    <div className="col-span-3 row-start-2 min-w-0 sm:col-span-1 sm:col-start-2 sm:row-start-1">
      <p className="flex items-baseline gap-2 text-[15px] leading-snug font-medium">
        <span>{option.trainName}</span>
        <span className="text-[13px] font-normal text-muted tabular-nums">
          {formatNumber(option.trainNumber)}
        </span>
      </p>
      <p className="mt-0.5 text-[13px] leading-snug text-muted">
        {option.className}
      </p>
    </div>
    <p className="col-start-3 row-start-1 text-end text-[15px] font-semibold whitespace-nowrap tabular-nums">
      {formatNumber(option.price)}
      <span className="ms-1 text-[12px] font-normal text-muted">
        {fa.currency}
      </span>
    </p>
  </li>
);

export default TrainRow;
