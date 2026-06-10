import { useFormStore } from '../../store/formStore';
import { IconEdit, IconSettings } from '../UI/Icons';
import { IconLink } from '../UI/Icons';

export function HeaderBar() {
  const formTitle    = useFormStore(s => s.formTitle);
  const setFormTitle = useFormStore(s => s.setFormTitle);
  const activeTab    = useFormStore(s => s.activeTab);
  const setActiveTab = useFormStore(s => s.setActiveTab);
  const fieldCount   = useFormStore(s => s.fields.length);
  const showToast    = useFormStore(s => s.showToast);

  const submissionUrl = `${window.location.origin}/forms/submit`;

  return (
    <div className="bg-white border-b border-ink-200 shrink-0 z-20 shadow-sm">
      {/* Title row */}
      <div className="flex items-center gap-4 px-6 pt-4 pb-3">
        <div className="flex-1 max-w-xl">
          <div className="relative">
            <input
              type="text"
              value={formTitle}
              onChange={e => setFormTitle(e.target.value.slice(0, 200))}
              maxLength={200}
              placeholder="Untitled Form"
              className="w-full text-xl font-semibold text-ink-900 bg-transparent border-0 border-b-2 border-ink-200 focus:border-brand-500 pb-1 pr-16 transition-colors placeholder-ink-300"
              style={{ outline: 'none', boxShadow: 'none' }}
            />
            <span className={`absolute right-1 bottom-2 text-xs font-mono tabular-nums ${formTitle.length >= 190 ? 'text-amber-500' : 'text-ink-400'}`}>
              {formTitle.length}/200
            </span>
          </div>
          <div className="flex items-center gap-1.5 mt-1.5">
            <IconLink className="w-3 h-3 text-ink-400 shrink-0"/>
            <span className="text-xs text-ink-400 font-mono truncate">{submissionUrl}</span>
          </div>
        </div>

        {/* Field counter badge */}
        <div className="ml-auto flex items-center gap-1.5 px-2.5 py-1 bg-ink-100 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-500"/>
          <span className="text-xs text-ink-600">{fieldCount} {fieldCount === 1 ? 'field' : 'fields'}</span>
        </div>
      </div>

      {/* Tab bar */}
      <div className="flex items-center px-6 gap-1">
        <button
          onClick={() => setActiveTab('editor')}
          className={`flex items-center gap-1.5 px-1 py-2.5 text-sm border-b-2 transition-all ${activeTab === 'editor' ? 'tab-active' : 'tab-inactive'}`}
        >
          <IconEdit className="w-3.5 h-3.5"/>
          Form Editor
        </button>
        <button
          onClick={() => showToast('Settings tab is not functional in this version', 'info')}
          className="flex items-center gap-1.5 px-1 py-2.5 text-sm border-b-2 border-transparent text-ink-500 hover:text-ink-700 transition-all ml-4"
        >
          <IconSettings className="w-3.5 h-3.5"/>
          Settings
        </button>
      </div>
    </div>
  );
}
