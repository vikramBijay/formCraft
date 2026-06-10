import { useFormStore } from '../../store/formStore';

export function OptionsLabel({ field }) {
  const updateFieldConfig = useFormStore(s => s.updateFieldConfig);
  return (
    <div>
      <label className="panel-label">Label</label>
      <input
        type="text"
        value={field.config.label ?? ''}
        onChange={e => updateFieldConfig(field.id, { label: e.target.value })}
        placeholder="Field label…"
        className="panel-input"
      />
    </div>
  );
}
