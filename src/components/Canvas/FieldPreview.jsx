import { US_STATES } from '../../constants/fieldTypes';

/**
 * Renders a disabled/preview version of a form field.
 * Used inside the canvas cards.
 */
export function FieldPreview({ field }) {
  const { type, config } = field;
  const ph  = config.placeholder ?? '';
  const opts = config.options ?? [];

  const baseInput = 'w-full px-3 py-2 text-sm rounded-lg border border-ink-200 bg-ink-50 text-ink-400 cursor-not-allowed';

  switch (type) {
    case 'text':
      return <input type="text" placeholder={ph || 'Text input…'} disabled className={baseInput}/>;

    case 'textarea':
      return <textarea placeholder={ph || 'Multi-line text…'} disabled rows={2} className={`${baseInput} resize-none`}/>;

    case 'number':
      return <input type="number" placeholder={ph || '0'} disabled className={baseInput}/>;

    case 'email':
      return <input type="email" placeholder={ph || 'email@example.com'} disabled className={baseInput}/>;

    case 'phone':
      return <input type="tel" placeholder={ph || '+1 (555) 000-0000'} disabled className={baseInput}/>;

    case 'date':
      return <input type="date" disabled className={baseInput}/>;

    case 'dropdown':
      return (
        <select disabled className={baseInput}>
          <option>{config.placeholder || 'Select an option…'}</option>
          {opts.map(o => <option key={o.id}>{o.label}</option>)}
        </select>
      );

    case 'radio':
      return (
        <div className="space-y-1.5">
          {(opts.length ? opts : [{ id: '_1', label: 'Option 1' }, { id: '_2', label: 'Option 2' }]).map(o => (
            <label key={o.id} className="flex items-center gap-2 cursor-not-allowed">
              <input type="radio" disabled/>
              <span className="text-sm text-ink-500">{o.label}</span>
            </label>
          ))}
        </div>
      );

    case 'checkbox':
      return (
        <div className="space-y-1.5">
          {(opts.length ? opts : [{ id: '_1', label: 'Option 1' }, { id: '_2', label: 'Option 2' }]).map(o => (
            <label key={o.id} className="flex items-center gap-2 cursor-not-allowed">
              <input type="checkbox" disabled className="rounded"/>
              <span className="text-sm text-ink-500">{o.label}</span>
            </label>
          ))}
        </div>
      );

    case 'file':
      return (
        <div className="border-2 border-dashed border-ink-200 rounded-lg px-4 py-4 text-center bg-ink-50">
          <svg className="w-6 h-6 text-ink-300 mx-auto mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"/>
          </svg>
          <p className="text-xs text-ink-400">Click or drag file to upload</p>
        </div>
      );

    case 'title':
      return <h2 className="text-xl font-bold text-ink-800 border-b border-ink-200 pb-2">{config.label || 'Section Title'}</h2>;

    case 'description':
      return <p className="text-sm text-ink-500 leading-relaxed">{config.label || 'Description text…'}</p>;

    case 'new-line':
      return (
        <div className="flex items-center gap-2 py-1">
          <div className="flex-1 h-px bg-ink-200"/>
          <span className="text-xs text-ink-400 font-mono">new line</span>
          <div className="flex-1 h-px bg-ink-200"/>
        </div>
      );

    case 'page-break':
      return (
        <div className="flex items-center gap-2 py-1">
          <div className="flex-1 h-px bg-brand-200"/>
          <span className="text-xs text-brand-400 font-mono px-2 py-0.5 border border-brand-200 rounded-full">page break</span>
          <div className="flex-1 h-px bg-brand-200"/>
        </div>
      );

    case 'hidden':
      return (
        <div className="flex items-center gap-2 px-3 py-2 bg-amber-50 border border-amber-200 rounded-lg">
          <svg className="w-4 h-4 text-amber-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"/>
          </svg>
          <span className="text-xs text-amber-700 font-medium">Hidden field</span>
          <span className="text-xs text-amber-500">value: {config.defaultValue || '(empty)'}</span>
        </div>
      );

    case 'state':
      return (
        <select disabled className={baseInput}>
          <option>Select state…</option>
          {US_STATES.slice(0, 3).map(s => <option key={s}>{s}</option>)}
        </select>
      );

    case 'city':
      return <input type="text" placeholder="Enter city…" disabled className={baseInput}/>;

    case 'state-city':
      return (
        <div className="grid grid-cols-2 gap-2">
          <select disabled className={baseInput}><option>Select state…</option></select>
          <input type="text" placeholder="City…" disabled className={baseInput}/>
        </div>
      );

    default:
      return <div className="text-xs text-ink-400 italic">Unknown field type: {type}</div>;
  }
}
