type Props = {
  signal: "BUY" | "SELL" | "HOLD";
};

export function SignalBadge({
  signal,
}: Props) {
  const styles = {
    BUY: "bg-green-500/20 text-green-400",
    SELL: "bg-red-500/20 text-red-400",
    HOLD: "bg-yellow-500/20 text-yellow-400",
  };

  return (
    <div
      className={`
        rounded-md px-4 py-2 text-center text-lg font-semibold
        ${styles[signal]}
      `}
    >
      {signal}
    </div>
  );
}