import { useFormStore } from '../../store/formStore';
import { IconPlus, IconX } from '../UI/Icons';

export function OptionsChoices({ field }) {
  const addOption    = useFormStore(s => s.addOption);
  const removeOption = useFormStore(s => s.removeOption);
  const updateOption = useFormStore(s => s.updateOption);

  const options = field.config.options ?? [];

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label className="panel-label mb-0">Options</label>
        <button
          onClick={() => addOption(field.id)}
          className="flex items-center gap-1 text-xs text-brand-600 hover:text-brand-700 font-medium transition-colors"
        >
          <IconPlus className="w-3 h-3"/>
          Add option
        </button>
      </div>

      <div className="space-y-1.5">
        {options.map((opt, idx) => (
          <div key={opt.id} className="flex items-center gap-1.5 group/opt">
            <div className="w-5 shrink-0 flex justify-center">
              <svg className="w-2.5 h-2.5 text-ink-300" fill="currentColor" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="4"/>
              </svg>
            </div>
            <input
              type="text"
              value={opt.label}
              onChange={e => updateOption(field.id, opt.id, e.target.value)}
              placeholder={`Option ${idx + 1}`}
              className="flex-1 px-2.5 py-1.5 text-xs rounded-md border border-ink-200 focus:border-brand-400 bg-white transition-colors"
            />
            <button
              onClick={() => removeOption(field.id, opt.id)}
              disabled={options.length <= 1}
              className="opacity-0 group-hover/opt:opacity-100 p-1 text-rose-400 hover:text-rose-600 hover:bg-rose-50 rounded transition-all disabled:opacity-20 disabled:cursor-not-allowed"
            >
              <IconX className="w-3.5 h-3.5"/>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
