import { twMerge } from "tailwind-merge";
import fa from "@/app/(home)/constants/fa";
import type { SearchQuery } from "@/app/(home)/types";
import { routeLabel } from "./labels";

type SkeletonProps = {
  query: SearchQuery;
};

const Skeleton = ({ query }: SkeletonProps) => (
  <div className="overflow-hidden rounded-2xl bg-surface shadow-[0_8px_28px_rgba(23,92,171,0.08)]">
    <p className="border-b border-line px-4 py-3 text-[13px] text-muted">
      {fa.results.loading(routeLabel(query))}
    </p>
    <ul className="animate-pulse">
      {["w-48", "w-40", "w-56"].map((width) => (
        <li
          key={width}
          className="grid grid-cols-[auto_minmax(12rem,1fr)_auto] items-center gap-x-4 gap-y-1 border-b border-line px-4 py-3.5 last:border-b-0 sm:grid-cols-[5.5rem_minmax(22rem,1fr)_auto] sm:gap-x-8 sm:py-4"
        >
          <span className="h-5 rounded bg-line" />
          <span className="flex min-w-0 flex-col gap-2">
            <span className={twMerge("h-3.5 rounded bg-line", width)} />
            <span className="h-3 w-32 rounded bg-line" />
          </span>
          <span className="h-4 w-16 justify-self-end rounded bg-line" />
        </li>
      ))}
    </ul>
  </div>
);

export default Skeleton;
