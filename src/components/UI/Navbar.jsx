import { useFormStore } from '../../store/formStore';
import { IconFormCraft, IconUndo, IconRedo, IconEye } from '../UI/Icons';

export function Navbar() {
  const undo         = useFormStore(s => s.undo);
  const redo         = useFormStore(s => s.redo);
  const historyIndex = useFormStore(s => s.historyIndex);
  const historyLen   = useFormStore(s => s.history.length);
  const setPreview   = useFormStore(s => s.setPreviewOpen);

  const canUndo = historyIndex > 0;
  const canRedo = historyIndex < historyLen - 1;

  return (
    <header className="flex items-center justify-between px-5 py-2.5 bg-ink-950 text-white border-b border-ink-800 shrink-0 z-30">
      {/* Brand */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-brand-500 flex items-center justify-center">
            <IconFormCraft className="w-4 h-4 text-white"/>
          </div>
          <span className="font-semibold text-sm tracking-tight">FormCraft</span>
        </div>
        <span className="text-ink-600 text-xs">|</span>
        <span className="text-ink-400 text-xs">Form Builder</span>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <button
          onClick={undo}
          disabled={!canUndo}
          title="Undo (Ctrl+Z)"
          className={`p-1.5 rounded-md transition-colors ${canUndo ? 'hover:bg-ink-800' : 'opacity-30 cursor-not-allowed'}`}
        >
          <IconUndo className="w-4 h-4 text-ink-300"/>
        </button>
        <button
          onClick={redo}
          disabled={!canRedo}
          title="Redo (Ctrl+Y)"
          className={`p-1.5 rounded-md transition-colors ${canRedo ? 'hover:bg-ink-800' : 'opacity-30 cursor-not-allowed'}`}
        >
          <IconRedo className="w-4 h-4 text-ink-300"/>
        </button>

        <div className="w-px h-4 bg-ink-700"/>

        <button
          onClick={() => setPreview(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-ink-300 hover:text-white hover:bg-ink-800 rounded-md transition-colors"
        >
          <IconEye className="w-3.5 h-3.5"/>
          Preview
        </button>
      </div>
    </header>
  );
}
