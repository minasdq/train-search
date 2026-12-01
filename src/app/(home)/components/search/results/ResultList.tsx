"use client";

import { useState } from "react";
import fa from "@/app/(home)/constants/fa";
import type { SearchQuery, TrainOption } from "@/app/(home)/types";
import { applyResultView } from "@/app/(home)/utils/trainOptions";
import Toolbar from "./Toolbar";
import TrainRow from "./TrainRow";

type ResultListProps = {
  query: SearchQuery;
  options: TrainOption[];
};

const ResultList = ({ query, options }: ResultListProps) => {
  const [sortByPrice, setSortByPrice] = useState(false);
  const [afterNoon, setAfterNoon] = useState(false);
  const visible = applyResultView(options, { sortByPrice, afterNoon });

  return (
    <div className="overflow-hidden rounded-2xl bg-surface shadow-[0_8px_28px_rgba(23,92,171,0.08)]">
      <Toolbar
        query={query}
        visibleCount={visible.length}
        total={options.length}
        sortByPrice={sortByPrice}
        afterNoon={afterNoon}
        onSortByPrice={setSortByPrice}
        onAfterNoon={setAfterNoon}
      />
      {visible.length === 0 ? (
        <p className="px-4 py-5 text-[14px] leading-relaxed text-muted">
          {fa.results.filterEmpty}
        </p>
      ) : (
        <ul>
          {visible.map((option) => (
            <TrainRow key={option.id} option={option} />
          ))}
        </ul>
      )}
    </div>
  );
};

export default ResultList;
