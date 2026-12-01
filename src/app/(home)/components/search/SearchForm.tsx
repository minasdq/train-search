"use client";

import { useState, type SubmitEvent } from "react";
import Field from "@/components/Field";
import fa from "../../constants/fa";
import { isKnownQuery } from "../../utils/stations";
import DateSelect from "./DateSelect";
import StationSelect from "./StationSelect";
import SwapButton from "./SwapButton";

type SearchFormProps = {
  from: number;
  to: number;
  date: string;
  onFrom: (stationId: number) => void;
  onTo: (stationId: number) => void;
  onDate: (iso: string) => void;
  onSwap: () => void;
  onSearch: () => void;
};

const SearchForm = ({
  from,
  to,
  date,
  onFrom,
  onTo,
  onDate,
  onSwap,
  onSearch,
}: SearchFormProps) => {
  const [swapped, setSwapped] = useState(false);
  const canSearch = isKnownQuery({ from, to, date });

  const swap = () => {
    setSwapped((flipped) => !flipped);
    onSwap();
  };

  const onSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearch();
  };

  return (
    <form
      className="-mt-14 rounded-3xl bg-surface p-5 shadow-[0_18px_50px_rgba(23,92,171,0.16)] sm:p-7"
      onSubmit={onSubmit}
    >
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.55fr)_minmax(16.5rem,0.85fr)_auto] lg:items-end">
        <div>
          <div className="mb-1.5 grid grid-cols-[minmax(0,1fr)_3rem_minmax(0,1fr)] gap-3 text-[13px] text-muted">
            <label htmlFor="from">{fa.origin}</label>
            <span />
            <label htmlFor="to">{fa.destination}</label>
          </div>
          <div className="relative grid grid-cols-[minmax(0,1fr)_3rem_minmax(0,1fr)] items-center gap-3">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute start-8 end-8 top-1/2 h-px bg-line"
            />
            <StationSelect
              id="from"
              value={from}
              blockedId={to}
              onChange={onFrom}
            />
            <SwapButton flipped={swapped} onClick={swap} />
            <StationSelect
              id="to"
              value={to}
              blockedId={from}
              onChange={onTo}
            />
          </div>
        </div>
        <Field label={fa.date} htmlFor="date">
          <DateSelect value={date} onChange={onDate} />
        </Field>
        <button
          type="submit"
          disabled={!canSearch}
          className="h-14 rounded-2xl bg-accent px-8 text-base font-medium text-white hover:bg-accent-press focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:bg-line disabled:text-muted"
        >
          {fa.search}
        </button>
      </div>
    </form>
  );
};

export default SearchForm;
