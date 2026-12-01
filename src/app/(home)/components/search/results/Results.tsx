import fa from "@/app/(home)/constants/fa";
import EmptyState from "@/components/EmptyState";
import ErrorState from "@/components/ErrorState";
import Idle from "@/components/Idle";
import type { Phase } from "../phase";
import { routeLabel } from "./labels";
import ResultList from "./ResultList";
import Skeleton from "./Skeleton";

type ResultsProps = {
  phase: Phase;
};

const Results = ({ phase }: ResultsProps) => {
  switch (phase.kind) {
    case "idle":
      return <Idle>{fa.results.idle}</Idle>;
    case "loading":
      return <Skeleton query={phase.query} />;
    case "error":
      return (
        <ErrorState title={fa.results.errorTitle}>
          {fa.results.errorBody(routeLabel(phase.query))}
        </ErrorState>
      );
    case "empty":
      return (
        <EmptyState title={fa.results.emptyTitle}>
          {fa.results.emptyBody(routeLabel(phase.query))}
        </EmptyState>
      );
    case "results":
      return <ResultList query={phase.query} options={phase.options} />;
    default: {
      const unexpected: never = phase;
      return unexpected;
    }
  }
};

export default Results;
