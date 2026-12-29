import { ViewTransition } from "react";

/**
 * Templates remount on every navigation, so enter/exit fire here (a layout would persist).
 * Plain navigations get a short fade-and-rise; shared elements (activity photos) morph on their own.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      {children}
    </ViewTransition>
  );
}
