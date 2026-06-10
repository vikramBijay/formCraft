import { useState } from 'react';
import {
  DndContext,
  DragOverlay,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useFormStore } from '../../store/formStore';
import { FieldCard } from './FieldCard';
import { FieldPreview } from './FieldPreview';
import { EmptyCanvas } from './EmptyCanvas';

/**
 * The main canvas area.
 * - Accepts drops from the Palette (via HTML5 drag events on the outer wrapper).
 * - Handles sortable reordering of existing cards via @dnd-kit.
 */
export function Canvas() {
  const fields        = useFormStore(s => s.fields);
  const addField      = useFormStore(s => s.addField);
  const reorderFields = useFormStore(s => s.reorderFields);

  const [isDragOver, setIsDragOver]         = useState(false);
  const [activeSortId, setActiveSortId]     = useState(null);

  // Sortable sensors — 8px distance prevents accidental drags on clicks
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } })
  );

  // ── Palette → Canvas (HTML5 drag) ─────────────────────────────────────────
  function handleDragOver(e) {
    // Only react to palette drags (which set 'text/plain' to the field type)
    if (e.dataTransfer.types.includes('text/plain')) {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'copy';
      setIsDragOver(true);
    }
  }

  function handleDragLeave(e) {
    // Only clear if leaving the canvas wrapper entirely
    if (!e.currentTarget.contains(e.relatedTarget)) setIsDragOver(false);
  }

  function handleDrop(e) {
    e.preventDefault();
    setIsDragOver(false);
    const type = e.dataTransfer.getData('text/plain');
    if (type) addField(type);
  }

  // ── Sortable (dnd-kit) ────────────────────────────────────────────────────
  function handleSortDragStart({ active }) {
    setActiveSortId(active.id);
  }

  function handleSortDragEnd({ active, over }) {
    setActiveSortId(null);
    if (!over || active.id === over.id) return;
    const oldIndex = fields.findIndex(f => f.id === active.id);
    const newIndex = fields.findIndex(f => f.id === over.id);
    reorderFields(oldIndex, newIndex);
  }

  const activeField = activeSortId ? fields.find(f => f.id === activeSortId) : null;

  return (
    <div
      className="flex-1 overflow-y-auto scrollbar-thin p-6"
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {fields.length === 0 ? (
        <EmptyCanvas isDragOver={isDragOver}/>
      ) : (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragStart={handleSortDragStart}
          onDragEnd={handleSortDragEnd}
        >
          <SortableContext items={fields.map(f => f.id)} strategy={verticalListSortingStrategy}>
            <div
              className={`space-y-3 min-h-[200px] rounded-2xl transition-all ${
                isDragOver ? 'outline-dashed outline-2 outline-brand-400 bg-brand-50/40 p-3' : ''
              }`}
            >
              {fields.map(field => (
                <FieldCard key={field.id} field={field}/>
              ))}

              {/* Bottom drop hint */}
              <div className={`h-10 rounded-xl border-2 border-dashed flex items-center justify-center text-xs transition-all ${
                isDragOver ? 'border-brand-400 bg-brand-50 text-brand-500' : 'border-ink-200 text-ink-400'
              }`}>
                {isDragOver ? 'Drop here to add at end' : '+ Drop new field here'}
              </div>
            </div>
          </SortableContext>

          {/* Drag overlay — shown while reordering */}
          <DragOverlay>
            {activeField && (
              <div className="bg-white rounded-xl border border-brand-400 shadow-2xl p-4 opacity-90 w-full max-w-2xl">
                <FieldPreview field={activeField}/>
              </div>
            )}
          </DragOverlay>
        </DndContext>
      )}
    </div>
  );
}
