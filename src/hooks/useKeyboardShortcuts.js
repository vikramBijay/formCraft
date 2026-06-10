import { useEffect } from 'react';
import { useFormStore } from '../store/formStore';

/**
 * Attaches Ctrl+Z / Ctrl+Y keyboard shortcuts for undo / redo.
 * Call once at the root level.
 */
export function useKeyboardShortcuts() {
  const undo = useFormStore(s => s.undo);
  const redo = useFormStore(s => s.redo);

  useEffect(() => {
    function handleKeyDown(e) {
      const ctrl = e.ctrlKey || e.metaKey;
      if (!ctrl) return;
      if (e.key === 'z') { e.preventDefault(); undo(); }
      if (e.key === 'y') { e.preventDefault(); redo(); }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [undo, redo]);
}
