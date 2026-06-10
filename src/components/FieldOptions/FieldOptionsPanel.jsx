import { useFormStore } from '../../store/formStore';
import { FIELD_META_MAP, LAYOUT_FIELD_TYPES, CHOICE_FIELD_TYPES, TEXT_FIELD_TYPES, PLACEHOLDER_FIELD_TYPES, DEFAULT_VALUE_FIELD_TYPES } from '../../constants/fieldTypes';
import { Toggle } from '../UI/Toggle';
import { OptionsLabel } from './OptionsLabel';
import { OptionsChoices } from './OptionsChoices';
import { IconX, IconTrash } from '../UI/Icons';

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-8 text-ink-400">
      <div className="w-12 h-12 rounded-xl bg-ink-100 flex items-center justify-center mb-3">
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/>
        </svg>
      </div>
      <p className="text-sm font-medium text-ink-500">No field selected</p>
      <p className="text-xs mt-1">Click the <strong>edit icon</strong> on any canvas field</p>
    </div>
  );
}

/**
 * The "Field Options" sub-panel shown when a field is being configured.
 */
export function FieldOptionsPanel() {
  const editingFieldId    = useFormStore(s => s.editingFieldId);
  const getEditingField   = useFormStore(s => s.getEditingField);
  const updateFieldConfig = useFormStore(s => s.updateFieldConfig);
  const requestDelete     = useFormStore(s => s.requestDelete);
  const closePanelEdit    = useFormStore(s => s.closePanelEdit);

  const field = getEditingField();

  if (!editingFieldId || !field) return <EmptyState/>;

  const { type, config } = field;
  const meta = FIELD_META_MAP[type] ?? { label: type, colorClass: 'bg-ink-100 text-ink-600' };

  const isLayout   = LAYOUT_FIELD_TYPES.includes(type);
  const isChoice   = CHOICE_FIELD_TYPES.includes(type);
  const isText     = TEXT_FIELD_TYPES.includes(type);
  const hasPh      = PLACEHOLDER_FIELD_TYPES.includes(type);
  const hasDefault = DEFAULT_VALUE_FIELD_TYPES.includes(type);
  const noRequired = [...LAYOUT_FIELD_TYPES, 'hidden'].includes(type);

  function patch(key, value) {
    updateFieldConfig(field.id, { [key]: value });
  }

  return (
    <div className="p-4 space-y-4 overflow-y-auto scrollbar-thin flex-1">
      {/* Type badge header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-sm font-bold ${meta.colorClass}`}>
            {meta.label.charAt(0)}
          </div>
          <div>
            <p className="text-sm font-semibold text-ink-800">{meta.label}</p>
            <p className="text-xs text-ink-400">Field Configuration</p>
          </div>
        </div>
        <button onClick={closePanelEdit} className="p-1 rounded hover:bg-ink-100 transition-colors text-ink-400">
          <IconX className="w-4 h-4"/>
        </button>
      </div>

      <div className="h-px bg-ink-100"/>

      {/* Label */}
      {!['new-line', 'page-break'].includes(type) && (
        <OptionsLabel field={field}/>
      )}

      {/* Placeholder */}
      {hasPh && (
        <div>
          <label className="panel-label">Placeholder</label>
          <input
            type="text"
            value={config.placeholder ?? ''}
            onChange={e => patch('placeholder', e.target.value)}
            placeholder="Placeholder text…"
            className="panel-input"
          />
        </div>
      )}

      {/* Default Value */}
      {hasDefault && (
        <div>
          <label className="panel-label">Default Value</label>
          <input
            type="text"
            value={config.defaultValue ?? ''}
            onChange={e => patch('defaultValue', e.target.value)}
            placeholder="Default…"
            className="panel-input"
          />
        </div>
      )}

      {/* Min / Max chars */}
      {isText && (
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="panel-label">Min Chars</label>
            <input
              type="number"
              value={config.minChars ?? ''}
              onChange={e => patch('minChars', e.target.value)}
              min={0}
              placeholder="0"
              className="panel-input"
            />
          </div>
          <div>
            <label className="panel-label">Max Chars</label>
            <input
              type="number"
              value={config.maxChars ?? ''}
              onChange={e => patch('maxChars', e.target.value)}
              min={0}
              placeholder="∞"
              className="panel-input"
            />
          </div>
        </div>
      )}

      {/* Options list */}
      {isChoice && <OptionsChoices field={field}/>}

      {/* CSS Class */}
      <div>
        <label className="panel-label">CSS Class</label>
        <input
          type="text"
          value={config.cssClass ?? ''}
          onChange={e => patch('cssClass', e.target.value)}
          placeholder="e.g. full-width"
          className="panel-input font-mono text-xs"
        />
      </div>

      {/* Required toggle */}
      {!noRequired && (
        <Toggle
          label="Required"
          description="Users must fill this field"
          checked={!!config.required}
          onChange={v => patch('required', v)}
        />
      )}

      <div className="h-px bg-ink-100"/>

      {/* Remove */}
      <button onClick={() => requestDelete(field.id)} className="btn-danger">
        <IconTrash className="w-3.5 h-3.5"/>
        Remove Element
      </button>
    </div>
  );
}
