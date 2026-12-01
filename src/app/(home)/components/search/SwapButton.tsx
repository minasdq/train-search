import swapIcon from "@/assets/icons/swap.svg";
import Icon from "@/components/Icon";
import fa from "../../constants/fa";

type SwapButtonProps = {
  flipped: boolean;
  onClick: () => void;
};

const SwapButton = ({ flipped, onClick }: SwapButtonProps) => (
  <button
    type="button"
    aria-label={fa.swap}
    onClick={onClick}
    className="relative z-10 grid size-12 place-items-center justify-self-center rounded-full bg-sun text-on-sun shadow-[0_8px_18px_rgba(246,201,69,0.45)] ring-4 ring-surface transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
  >
    <span
      className={`transition-transform duration-300 ${flipped ? "rotate-180" : ""}`}
    >
      <Icon icon={swapIcon} className="size-5" />
    </span>
  </button>
);

export default SwapButton;
