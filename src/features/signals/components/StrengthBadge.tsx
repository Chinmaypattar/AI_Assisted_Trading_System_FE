type Props = {
  strength:
    | "WEAK"
    | "LOW"
    | "MEDIUM"
    | "HIGH";
};

export function StrengthBadge({
  strength,
}: Props) {
  const styles = {
    WEAK: "bg-zinc-800 text-zinc-400",
    LOW: "bg-blue-500/20 text-blue-400",
    MEDIUM:
      "bg-orange-500/20 text-orange-400",
    HIGH: "bg-green-500/20 text-green-400",
  };

  return (
    <span
      className={`
        rounded-md px-2 py-1 text-sm
        ${styles[strength]}
      `}
    >
      {strength}
    </span>
  );
}