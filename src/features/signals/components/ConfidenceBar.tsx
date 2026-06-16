type Props = {
  confidence: number;
};

export function ConfidenceBar({
  confidence,
}: Props) {
  const percent = Math.round(
    confidence * 100
  );

  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span>Confidence</span>
        <span>{percent}%</span>
      </div>

      <div className="h-2 rounded bg-zinc-800">
        <div
          className="h-2 rounded bg-blue-500"
          style={{
            width: `${percent}%`,
          }}
        />
      </div>
    </div>
  );
}