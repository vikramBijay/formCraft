import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useFormStore } from '../../store/formStore';
import { FIELD_META_MAP, LAYOUT_FIELD_TYPES } from '../../constants/fieldTypes';
import { FieldPreview } from './FieldPreview';
import { IconGrip, IconEdit, IconCopy, IconTrash } from '../UI/Icons';

/**
 * A single draggable-sortable field card on the canvas.
 * @param {{ field: object }} props
 */
export function FieldCard({ field }) {
  const editingFieldId = useFormStore(s => s.editingFieldId);
  const editField      = useFormStore(s => s.editField);
  const duplicateField = useFormStore(s => s.duplicateField);
  const requestDelete  = useFormStore(s => s.requestDelete);

  const isEditing = editingFieldId === field.id;
  const meta      = FIELD_META_MAP[field.type] ?? { label: field.type, colorClass: 'bg-ink-100 text-ink-600' };
  const isLayout  = LAYOUT_FIELD_TYPES.includes(field.type);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: field.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.35 : 1,
    zIndex:  isDragging ? 50 : undefined,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`field-card bg-white rounded-xl border shadow-sm group transition-all ${
        isEditing
          ? 'border-brand-400 ring-2 ring-brand-100'
          : 'border-ink-200 hover:border-ink-300 hover:shadow-md'
      } ${isDragging ? 'scale-[1.01]' : ''}`}
    >
      {/* Card header */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-ink-100">
        <div className="flex items-center gap-2">
          {/* Drag handle */}
          <button
            className="p-1 rounded hover:bg-ink-100 transition-colors cursor-grab active:cursor-grabbing touch-none"
            title="Drag to reorder"
            {...attributes}
            {...listeners}
          >
            <IconGrip className="w-4 h-4 text-ink-400"/>
          </button>

          <div className="flex items-center gap-1.5">
            <span className="text-xs font-medium text-ink-500 uppercase tracking-wide">{meta.label}</span>
            {field.config.required && (
              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-rose-50 text-rose-500 font-semibold border border-rose-100">
                Required
              </span>
            )}
          </div>
        </div>

        {/* Action buttons — visible on hover */}
        <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => editField(field.id)}
            title="Configure"
            className="p-1.5 rounded-lg hover:bg-brand-50 hover:text-brand-600 text-ink-400 transition-colors"
          >
            <IconEdit className="w-3.5 h-3.5"/>
          </button>
          <button
            onClick={() => duplicateField(field.id)}
            title="Duplicate"
            className="p-1.5 rounded-lg hover:bg-green-50 hover:text-green-600 text-ink-400 transition-colors"
          >
            <IconCopy className="w-3.5 h-3.5"/>
          </button>
          <button
            onClick={() => requestDelete(field.id)}
            title="Delete"
            className="p-1.5 rounded-lg hover:bg-rose-50 hover:text-rose-500 text-ink-400 transition-colors"
          >
            <IconTrash className="w-3.5 h-3.5"/>
          </button>
        </div>
      </div>

      {/* Field preview body */}
      <div className="px-4 py-3">
        {!isLayout && (
          <div className="mb-1.5">
            <span className="text-sm font-medium text-ink-700">{field.config.label || 'Untitled Field'}</span>
            {field.config.required && <span className="text-rose-500 ml-0.5 text-sm">*</span>}
          </div>
        )}
        <FieldPreview field={field}/>
      </div>
    </div>
  );
}
