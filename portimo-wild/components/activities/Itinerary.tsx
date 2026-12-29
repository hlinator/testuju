export function Itinerary({ steps }: { steps: { time: string; text: string }[] }) {
  return (
    <ol className="border-b border-ink/20">
      {steps.map((s) => (
        <li key={s.time} className="grid grid-cols-[4rem_1fr] border-t border-ink/20 py-4 text-lg">
          <span className="font-semibold tabular-nums">{s.time}</span>
          <span>{s.text}</span>
        </li>
      ))}
    </ol>
  );
}
