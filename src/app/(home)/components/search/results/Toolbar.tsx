import fa from "@/app/(home)/constants/fa";
import type { SearchQuery } from "@/app/(home)/types";
import SortButton from "@/components/SortButton";
import AfterNoonToggle from "./AfterNoonToggle";
import { countLabel, routeLabel } from "./labels";

type ToolbarProps = {
  query: SearchQuery;
  visibleCount: number;
  total: number;
  sortByPrice: boolean;
  afterNoon: boolean;
  onSortByPrice: (value: boolean) => void;
  onAfterNoon: (value: boolean) => void;
};

const Toolbar = ({
  query,
  visibleCount,
  total,
  sortByPrice,
  afterNoon,
  onSortByPrice,
  onAfterNoon,
}: ToolbarProps) => (
  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3">
    <p className="text-[13px] text-muted">
      {routeLabel(query)}
      <span className="mx-1.5 text-line" aria-hidden="true">
        ·
      </span>
      {countLabel(visibleCount, total)}
    </p>
    <div className="flex flex-wrap items-center gap-2">
      <div
        className="flex h-9 rounded-lg border border-line p-0.5"
        role="group"
        aria-label={fa.results.sort}
      >
        <SortButton
          isActive={!sortByPrice}
          onClick={() => onSortByPrice(false)}
        >
          {fa.results.sortDefault}
        </SortButton>
        <SortButton isActive={sortByPrice} onClick={() => onSortByPrice(true)}>
          {fa.results.sortPrice}
        </SortButton>
      </div>
      <AfterNoonToggle
        pressed={afterNoon}
        onToggle={() => onAfterNoon(!afterNoon)}
      />
    </div>
  </div>
);

export default Toolbar;
