import ArrowIcon from "./ArrowIcon";

interface SliderArrowButtonProps {
  direction: "left" | "right";
  label: string;
  disabled: boolean;
  onClick: () => void;
}

export default function SliderArrowButton({ direction, label, disabled, onClick }: SliderArrowButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-disabled={disabled}
      onClick={onClick}
      className={`group inline-flex items-center justify-center size-10 p-0 border-0 rounded-[4px] bg-white text-primary ${
        disabled ? "opacity-45 cursor-default" : "cursor-pointer"
      }`}
    >
      <ArrowIcon
        direction={direction}
        className={
          disabled
            ? ""
            : `group-hover:text-accent ${direction === "left" ? "group-hover:-translate-x-0.75" : "group-hover:translate-x-0.75"}`
        }
      />
    </button>
  );
}
