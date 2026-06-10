/**
 * Displayed when there are no fields on the canvas.
 */
export function EmptyCanvas({ isDragOver }) {
  return (
    <div
      className={`flex flex-col items-center justify-center min-h-[420px] border-2 border-dashed rounded-2xl bg-white transition-all duration-200 ${
        isDragOver
          ? 'border-brand-400 bg-brand-50 shadow-[0_0_0_3px_rgba(59,101,248,.15)]'
          : 'border-ink-300'
      }`}
    >
      <div className="w-16 h-16 rounded-2xl bg-brand-50 border border-brand-100 flex items-center justify-center mb-4">
        <svg className="w-7 h-7 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z"/>
        </svg>
      </div>
      <p className="text-ink-600 font-medium text-sm">
        {isDragOver ? 'Drop to add this field' : 'Drag fields from the right panel to build your form'}
      </p>
      <p className="text-ink-400 text-xs mt-1">Or click any field type in the palette →</p>
      <div className="flex items-center gap-1.5 mt-4 px-3 py-1.5 bg-ink-100 rounded-full">
        <span className="w-1.5 h-1.5 rounded-full bg-ink-400 animate-pulse"/>
        <span className="text-xs text-ink-500 font-mono">Ctrl+Z / Ctrl+Y to undo / redo</span>
      </div>
    </div>
  );
}
