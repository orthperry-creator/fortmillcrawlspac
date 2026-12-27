export function QuickAnswer({ children }: { children: string }) {
  return (
    <aside className="quick-answer" aria-label="Quick answer">
      <p className="quick-answer-label">Quick answer</p>
      <p>{children}</p>
    </aside>
  );
}
