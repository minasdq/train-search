"use client";

import trainIcon from "@/assets/icons/train.svg";
import Icon from "@/components/Icon";
import fa from "../constants/fa";
import Preferences from "./Preferences";
import Results from "./search/results/Results";
import SearchForm from "./search/SearchForm";
import useTrainSearch from "./search/useTrainSearch";

const SearchScreen = () => {
  const { query, phase, setFrom, setTo, setDate, swapPlaces, search } =
    useTrainSearch();

  return (
    <div className="min-h-screen">
      <header className="bg-[linear-gradient(145deg,#145fb8_0%,#2b93f6_46%,#67b8ff_100%)] dark:bg-[linear-gradient(160deg,#0c335c_0%,#1768b8_72%,#1d74e0_100%)]">
        <div className="mx-auto flex max-w-260 items-center justify-between gap-3 px-4 pt-6 pb-24">
          <h1 className="inline-flex items-center gap-3 rounded-2xl bg-sun px-5 py-3.5 text-base font-semibold text-on-sun shadow-[0_10px_24px_rgba(18,58,110,0.18)]">
            <Icon icon={trainIcon} className="h-4.5 w-10" />
            {fa.train}
          </h1>
          <Preferences />
        </div>
      </header>

      <main className="mx-auto max-w-260 px-4 pb-16">
        <SearchForm
          from={query.from}
          to={query.to}
          date={query.date}
          onFrom={setFrom}
          onTo={setTo}
          onDate={setDate}
          onSwap={swapPlaces}
          onSearch={search}
        />

        <section
          className="mt-6"
          aria-live="polite"
          aria-busy={phase.kind === "loading"}
        >
          <Results phase={phase} />
        </section>
      </main>
    </div>
  );
};

export default SearchScreen;
