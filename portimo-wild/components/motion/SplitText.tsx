import { Fragment, type CSSProperties } from "react";

/** Server-rendered word split; words rise in when an ancestor `.reveal` gets `is-in`. */
export function SplitText({ text, className = "", baseDelay = 0 }: { text: string; className?: string; baseDelay?: number }) {
  const words = text.split(" ");
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span aria-hidden className="split-word">
            <span style={{ "--i": i, "--bd": `${baseDelay}ms` } as CSSProperties}>{w}</span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}
