import { twMerge } from "tailwind-merge";
import fa from "@/app/(home)/constants/fa";
import checkIcon from "@/assets/icons/check.svg";
import Icon from "@/components/Icon";

type AfterNoonToggleProps = {
  pressed: boolean;
  onToggle: () => void;
};

const AfterNoonToggle = ({ pressed, onToggle }: AfterNoonToggleProps) => (
  <button
    type="button"
    aria-pressed={pressed}
    onClick={onToggle}
    className={twMerge(
      "inline-flex h-9 items-center gap-2 rounded-lg border px-2.5 text-[13px]",
      pressed ? "border-accent text-accent" : "border-line text-ink",
    )}
  >
    <span
      className={twMerge(
        "grid size-4 place-items-center rounded-sm border",
        pressed
          ? "border-accent bg-accent text-white"
          : "border-line bg-surface text-transparent",
      )}
    >
      <Icon icon={checkIcon} className="size-3" />
    </span>
    {fa.results.afterNoon}
  </button>
);

export default AfterNoonToggle;
