import { useFormStore } from '../../store/formStore';

/**
 * A single draggable tile in the field palette.
 * @param {{ tile: { type, label, colorClass } }} props
 */
export function PaletteTile({ tile }) {
  const addField = useFormStore(s => s.addField);

  function handleDragStart(e) {
    e.dataTransfer.effectAllowed = 'copy';
    e.dataTransfer.setData('text/plain', tile.type);
    e.currentTarget.classList.add('opacity-40', 'scale-95');
  }

  function handleDragEnd(e) {
    e.currentTarget.classList.remove('opacity-40', 'scale-95');
  }

  return (
    <button
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onClick={() => addField(tile.type)}
      className="palette-tile group/tile"
      title={`Add ${tile.label}`}
    >
      <span className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 text-xs font-bold ${tile.colorClass}`}>
        {tile.label.charAt(0)}
      </span>
      <span className="text-xs text-ink-700 font-medium truncate group-hover/tile:text-brand-700">
        {tile.label}
      </span>
    </button>
  );
}
