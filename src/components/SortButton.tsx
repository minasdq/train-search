import { PropsWithChildren } from "react";
import { twMerge } from "tailwind-merge";

type SortButtonProps = {
  isActive: boolean;
  onClick: VoidFunction;
};

const SortButton = ({
  isActive,
  onClick,
  children,
}: PropsWithChildren<SortButtonProps>) => (
  <button
    type="button"
    onClick={onClick}
    className={twMerge(
      "h-8 rounded-md px-2.5 text-[13px]",
      isActive ? "bg-accent text-white" : "text-muted hover:text-ink",
    )}
  >
    {children}
  </button>
);

export default SortButton;
