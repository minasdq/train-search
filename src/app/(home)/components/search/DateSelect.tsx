import chevronIcon from "@/assets/icons/chevron.svg";
import Icon from "@/components/Icon";
import { TRAVEL_DATES } from "../../constants/stations";
import { formatTravelDate } from "../../utils/travelDate";

type DateSelectProps = {
  value: string;
  onChange: (iso: string) => void;
};

const DateSelect = ({ value, onChange }: DateSelectProps) => (
  <div className="relative">
    <select
      id="date"
      name="date"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className="h-14 w-full appearance-none rounded-2xl border border-line bg-surface ps-4 pe-10 text-base text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {TRAVEL_DATES.map((iso) => (
        <option key={iso} value={iso}>
          {formatTravelDate(iso)}
        </option>
      ))}
    </select>
    <span className="pointer-events-none absolute inset-y-0 end-0 flex w-9 items-center justify-center text-muted">
      <Icon icon={chevronIcon} className="size-4" />
    </span>
  </div>
);

export default DateSelect;
