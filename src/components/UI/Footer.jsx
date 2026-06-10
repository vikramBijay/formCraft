import { useFormStore } from '../../store/formStore';
import { IconCode, IconChevronRight } from '../UI/Icons';

export function Footer() {
  const fieldCount   = useFormStore(s => s.fields.length);
  const clearCanvas  = useFormStore(s => s.clearCanvas);
  const setJsonModal = useFormStore(s => s.setJsonModal);
  const getSchema    = useFormStore(s => s.getSchema);
  const showToast    = useFormStore(s => s.showToast);

  function handleNext() {
    console.log('[FormCraft] Form Schema:', getSchema());
    setJsonModal(true);
    showToast('Schema logged to console', 'success');
  }

  return (
    <footer className="flex items-center justify-between px-6 py-3.5 bg-white border-t border-ink-200 shrink-0 z-20 shadow-[0_-1px_3px_rgba(0,0,0,.04)]">
      <div className="flex items-center gap-3">
        <button onClick={clearCanvas} className="btn-ghost">Cancel</button>
        <span className="text-xs text-ink-400">
          {fieldCount} {fieldCount === 1 ? 'field' : 'fields'} added
        </span>
      </div>

      <div className="flex items-center gap-2">
        <button onClick={() => setJsonModal(true)} className="flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-ink-600 hover:bg-ink-100 rounded-lg border border-ink-200 transition-colors">
          <IconCode className="w-4 h-4"/>
          View JSON
        </button>
        <button onClick={handleNext} className="btn-primary">
          <span>Next</span>
          <IconChevronRight className="w-4 h-4"/>
        </button>
      </div>
    </footer>
  );
}
