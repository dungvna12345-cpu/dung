export function FlowingWave({
  fromColor,
  toColor,
  flip = false,
}: {
  fromColor: string;
  toColor: string;
  flip?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      style={{ backgroundColor: fromColor }}
      className="relative -my-px w-full overflow-hidden leading-none select-none"
    >
      <svg
        viewBox="0 0 1440 84"
        preserveAspectRatio="none"
        className={`block h-12 w-full sm:h-16 ${flip ? '-scale-x-100' : ''}`}
      >
        <path
          d="M0,26 C260,84 540,0 880,44 C1140,78 1310,32 1440,18 L1440,84 L0,84 Z"
          fill={toColor}
        />
      </svg>
    </div>
  );
}

