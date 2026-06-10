import { useFormStore } from '../../store/formStore';
import { IconCheck, IconInfo } from './Icons';

const TOAST_STYLES = {
  success: 'bg-green-600 text-white',
  error:   'bg-rose-600 text-white',
  info:    'bg-ink-900 text-white',
};

function Toast({ toast }) {
  return (
    <div className={`flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg text-sm font-medium max-w-xs toast-enter ${TOAST_STYLES[toast.type] ?? TOAST_STYLES.info}`}>
      {toast.type === 'success' ? <IconCheck className="w-4 h-4 shrink-0"/> : <IconInfo className="w-4 h-4 shrink-0"/>}
      <span>{toast.message}</span>
    </div>
  );
}

export function ToastStack() {
  const toasts = useFormStore(s => s.toasts);
  return (
    <div className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2 pointer-events-none">
      {toasts.map(t => <Toast key={t.id} toast={t}/>)}
    </div>
  );
}
