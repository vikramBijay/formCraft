import { useFormStore } from '../../store/formStore';
import { IconCopy, IconX } from '../UI/Icons';

export function JsonModal() {
  const jsonModalOpen = useFormStore(s => s.jsonModalOpen);
  const setJsonModal  = useFormStore(s => s.setJsonModal);
  const getSchema     = useFormStore(s => s.getSchema);
  const showToast     = useFormStore(s => s.showToast);

  if (!jsonModalOpen) return null;

  const json = JSON.stringify(getSchema(), null, 2);

  function handleCopy() {
    navigator.clipboard.writeText(json)
      .then(() => showToast('Copied!', 'success'))
      .catch(() => showToast('Copy failed', 'error'));
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/60 p-4"
      onClick={() => setJsonModal(false)}
    >
      <div
        className="w-full max-w-2xl bg-ink-950 rounded-2xl shadow-2xl overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Toolbar */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-ink-800">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-rose-400"/>
            <div className="w-2 h-2 rounded-full bg-amber-400"/>
            <div className="w-2 h-2 rounded-full bg-green-400"/>
            <span className="ml-2 text-xs text-ink-400 font-mono">form-schema.json</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-md border border-ink-700 text-ink-300 hover:bg-ink-800 hover:text-white transition-colors"
            >
              <IconCopy className="w-3 h-3"/>
              Copy
            </button>
            <button
              onClick={() => setJsonModal(false)}
              className="p-1.5 rounded-md hover:bg-ink-800 text-ink-500 transition-colors"
            >
              <IconX className="w-4 h-4"/>
            </button>
          </div>
        </div>
        <pre className="text-green-400 text-xs p-5 overflow-auto max-h-[65vh] scrollbar-thin font-mono leading-relaxed">
          {json}
        </pre>
      </div>
    </div>
  );
}
