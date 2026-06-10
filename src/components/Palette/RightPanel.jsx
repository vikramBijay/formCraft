import { useFormStore } from '../../store/formStore';
import { PalettePanel } from '../Palette/PalettePanel';
import { FieldOptionsPanel } from '../FieldOptions/FieldOptionsPanel';
import { IconPlus, IconTune } from '../UI/Icons';

export function RightPanel() {
  const panelTab      = useFormStore(s => s.panelTab);
  const setPanelTab   = useFormStore(s => s.setPanelTab);
  const editingFieldId = useFormStore(s => s.editingFieldId);
  const closePanelEdit = useFormStore(s => s.closePanelEdit);

  function switchToAdd() {
    setPanelTab('add');
    closePanelEdit();
  }

  return (
    <aside className="w-80 shrink-0 bg-white border-l border-ink-200 flex flex-col shadow-md z-10">
      {/* Sub-tab bar */}
      <div className="flex border-b border-ink-200 px-1 pt-1 shrink-0">
        <button
          onClick={switchToAdd}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 text-xs border-b-2 transition-all rounded-t-md ${
            panelTab === 'add' ? 'tab-active bg-brand-50/50' : 'tab-inactive'
          }`}
        >
          <IconPlus className="w-3.5 h-3.5"/>
          Add Fields
        </button>
        <button
          onClick={() => setPanelTab('options')}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 text-xs border-b-2 transition-all rounded-t-md ${
            panelTab === 'options' ? 'tab-active bg-brand-50/50' : 'tab-inactive'
          }`}
        >
          <IconTune className="w-3.5 h-3.5"/>
          Field Options
          {editingFieldId && (
            <span className="w-1.5 h-1.5 rounded-full bg-brand-500 ml-0.5"/>
          )}
        </button>
      </div>

      {/* Panel content */}
      <div className="flex flex-col flex-1 overflow-hidden">
        {panelTab === 'add'     && <PalettePanel/>}
        {panelTab === 'options' && <FieldOptionsPanel/>}
      </div>
    </aside>
  );
}
