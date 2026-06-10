import { useFormStore } from '../../store/formStore';
import { IconTrash } from '../UI/Icons';

export function DeleteConfirmModal() {
  const deleteTargetId = useFormStore(s => s.deleteTargetId);
  const cancelDelete   = useFormStore(s => s.cancelDelete);
  const confirmDelete  = useFormStore(s => s.confirmDelete);

  if (!deleteTargetId) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-ink-950/50 p-4"
      onClick={cancelDelete}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl p-6 max-w-sm w-full"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center shrink-0">
            <IconTrash className="w-5 h-5 text-rose-500"/>
          </div>
          <div>
            <h3 className="font-semibold text-ink-900 text-sm">Remove this field?</h3>
            <p className="text-sm text-ink-500 mt-1">You can undo this action with <kbd className="px-1.5 py-0.5 bg-ink-100 rounded text-xs font-mono">Ctrl+Z</kbd>.</p>
          </div>
        </div>

        <div className="flex items-center gap-2 mt-5 justify-end">
          <button onClick={cancelDelete} className="btn-ghost text-sm">Cancel</button>
          <button
            onClick={confirmDelete}
            className="px-4 py-2 text-sm rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-semibold transition-colors"
          >
            Remove Field
          </button>
        </div>
      </div>
    </div>
  );
}
