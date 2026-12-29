"use client";

/** Runs on hard loads; inert (text/plain) when React renders it on the client — per Next's "preventing flash" guide. */
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
