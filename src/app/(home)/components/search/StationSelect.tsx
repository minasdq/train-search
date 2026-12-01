import chevronIcon from "@/assets/icons/chevron.svg";
import Icon from "@/components/Icon";
import { STATIONS } from "../../constants/stations";

type StationSelectProps = {
  id: string;
  value: number;
  blockedId: number;
  onChange: (stationId: number) => void;
};

const StationSelect = ({
  id,
  value,
  blockedId,
  onChange,
}: StationSelectProps) => (
  <div className="relative">
    <select
      id={id}
      name={id}
      value={value}
      onChange={(event) => onChange(Number(event.target.value))}
      className="h-14 w-full appearance-none rounded-2xl border border-line bg-surface ps-4 pe-10 text-base text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {STATIONS.map((station) => (
        <option
          key={station.id}
          value={station.id}
          disabled={station.id === blockedId}
        >
          {station.name}
        </option>
      ))}
    </select>
    <span className="pointer-events-none absolute inset-y-0 end-0 flex w-9 items-center justify-center text-muted">
      <Icon icon={chevronIcon} className="size-4" />
    </span>
  </div>
);

export default StationSelect;
