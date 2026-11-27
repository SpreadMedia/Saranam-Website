import { ViewTransition } from "react";

// Re-mounted on every navigation (unlike the layout), so the outgoing page
// plays its exit animation and the new page rises in. See .page-enter and
// .page-exit in globals.css.
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
