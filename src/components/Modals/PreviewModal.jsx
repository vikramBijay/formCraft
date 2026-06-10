import { useFormStore } from '../../store/formStore';
import { US_STATES } from '../../constants/fieldTypes';
import { IconX } from '../UI/Icons';

function PreviewField({ field }) {
  const { type, config } = field;
  const inputCls = 'w-full px-3 py-2 text-sm rounded-lg border border-ink-200 focus:border-brand-400 bg-white transition-colors';

  switch (type) {
    case 'text':     return <input type="text"   placeholder={config.placeholder} required={config.required} className={inputCls}/>;
    case 'textarea': return <textarea placeholder={config.placeholder} required={config.required} rows={3} className={`${inputCls} resize-none`}/>;
    case 'number':   return <input type="number" placeholder={config.placeholder} required={config.required} className={inputCls}/>;
    case 'email':    return <input type="email"  placeholder={config.placeholder} required={config.required} className={inputCls}/>;
    case 'phone':    return <input type="tel"    placeholder={config.placeholder} required={config.required} className={inputCls}/>;
    case 'date':     return <input type="date"   required={config.required} className={inputCls}/>;
    case 'file':     return <input type="file" className="w-full text-sm text-ink-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-medium file:bg-brand-50 file:text-brand-600 hover:file:bg-brand-100"/>;
    case 'dropdown':
      return (
        <select required={config.required} className={inputCls}>
          <option value="">Select…</option>
          {(config.options ?? []).map(o => <option key={o.id} value={o.label}>{o.label}</option>)}
        </select>
      );
    case 'radio':
      return (
        <div className="space-y-1.5">
          {(config.options ?? []).map(o => (
            <label key={o.id} className="flex items-center gap-2 cursor-pointer">
              <input type="radio" name={`r_${field.id}`} value={o.label}/>
              <span className="text-sm text-ink-700">{o.label}</span>
            </label>
          ))}
        </div>
      );
    case 'checkbox':
      return (
        <div className="space-y-1.5">
          {(config.options ?? []).map(o => (
            <label key={o.id} className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" value={o.label} className="rounded"/>
              <span className="text-sm text-ink-700">{o.label}</span>
            </label>
          ))}
        </div>
      );
    case 'title':
      return <h3 className="text-lg font-bold text-ink-800 border-b border-ink-200 pb-2">{config.label || 'Section Title'}</h3>;
    case 'description':
      return <p className="text-sm text-ink-500">{config.label || 'Description…'}</p>;
    case 'new-line':
      return <hr className="border-ink-200"/>;
    case 'page-break':
      return (
        <div className="flex items-center gap-2">
          <div className="flex-1 h-px bg-brand-200"/>
          <span className="text-xs text-brand-400">Page Break</span>
          <div className="flex-1 h-px bg-brand-200"/>
        </div>
      );
    case 'state':
      return (
        <select className={inputCls}>
          <option value="">Select state…</option>
          {US_STATES.map(s => <option key={s}>{s}</option>)}
        </select>
      );
    case 'city':
      return <input type="text" placeholder="Enter city…" className={inputCls}/>;
    case 'state-city':
      return (
        <div className="grid grid-cols-2 gap-2">
          <select className={inputCls}><option value="">Select state…</option>{US_STATES.map(s=><option key={s}>{s}</option>)}</select>
          <input type="text" placeholder="City…" className={inputCls}/>
        </div>
      );
    default:
      return null;
  }
}

const LABEL_HIDDEN = ['title', 'description', 'new-line', 'page-break'];

export function PreviewModal() {
  const previewOpen  = useFormStore(s => s.previewOpen);
  const setPreview   = useFormStore(s => s.setPreviewOpen);
  const fields       = useFormStore(s => s.fields);
  const formTitle    = useFormStore(s => s.formTitle);

  if (!previewOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-ink-950/60 overflow-y-auto py-10 px-4"
      style={{ backdropFilter: 'blur(2px)' }}
      onClick={() => setPreview(false)}
    >
      <div
        className="w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-ink-100">
          <div>
            <h2 className="font-semibold text-ink-900 text-sm">{formTitle || 'Untitled Form'}</h2>
            <p className="text-xs text-ink-400 mt-0.5">Live Preview</p>
          </div>
          <button onClick={() => setPreview(false)} className="p-2 rounded-lg hover:bg-ink-100 text-ink-400 transition-colors">
            <IconX className="w-4 h-4"/>
          </button>
        </div>

        {/* Form */}
        <div className="px-6 py-5 max-h-[70vh] overflow-y-auto scrollbar-thin">
          {fields.length === 0 ? (
            <div className="text-center py-12 text-ink-400"><p className="text-sm">No fields added yet.</p></div>
          ) : (
            <form onSubmit={e => e.preventDefault()} className="space-y-4">
              {fields.map(field => (
                <div key={field.id} className={field.config.cssClass}>
                  {!LABEL_HIDDEN.includes(field.type) && (
                    <label className="block text-sm font-medium text-ink-700 mb-1.5">
                      {field.config.label || 'Untitled'}
                      {field.config.required && <span className="text-rose-500 ml-0.5">*</span>}
                    </label>
                  )}
                  <PreviewField field={field}/>
                </div>
              ))}
              <button type="submit" className="w-full mt-2 py-2.5 px-4 rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold transition-colors">
                Submit Form
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
