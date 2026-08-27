
const LINES = [
  { label: "Role", value: "Front-end Developer" },
  { label: "Base", value: "Cirebon, ID" },
  { label: "Focus", value: "POS · Invoicing · Admin tools" },
  { label: "Stack", value: "React · React Native · Tailwind" },
  { label: "Status", value: "Open to work" },
];

/**
 * The hero's signature element: an "intro slip" styled like a printed
 * receipt from the same family of systems this portfolio's projects
 * actually run on (POS, invoicing). Perforated edges top/bottom, a
 * dotted leader between label/value the way a receipt aligns prices,
 * and the one stamp-red mark on the page used exactly the way its
 * name suggests — an ink stamp, not decoration.
 */
const ReceiptCard = () => {
  return (
    <div className="mx-auto w-full max-w-sm bg-paper-raised text-ink shadow-custom">
      <div className="edge-perforated h-2" aria-hidden="true" />

      <div className="px-6 py-6 tablet:px-7 tablet:py-7">
        <div className="flex items-baseline justify-between border-b border-dashed border-line pb-3 font-mono text-label uppercase tracking-[0.14em] text-ink-muted">
          <span>Quietly Dev</span>
          <span>No. 001</span>
        </div>

        <dl className="mt-4 space-y-3 font-mono text-caption tablet:text-body">
          {LINES.map((line) => (
            <div key={line.label} className="flex items-baseline gap-2">
              <dt className="shrink-0 uppercase tracking-[0.1em] text-ink-faint">{line.label}</dt>
              <span
                className="h-0 flex-1 -translate-y-1 border-b border-dotted border-line"
                aria-hidden="true"
              />
              <dd className="text-right text-ink">{line.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 flex items-center justify-between gap-4 border-t border-dashed border-line pt-4">
          <span className="font-mono text-caption text-ink-faint">Thanks for stopping by.</span>
          <span
            className="shrink-0 -rotate-6 border-2 border-stamp px-2 py-1 font-mono text-label font-semibold uppercase tracking-[0.14em] text-stamp"
            aria-hidden="true"
          >
            Verified
          </span>
        </div>
      </div>

      <div className="edge-perforated h-2 rotate-180" aria-hidden="true" />
    </div>
  );
};

export default ReceiptCard;
