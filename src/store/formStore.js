import { create } from 'zustand';
import { nanoid } from 'nanoid';
import { createField } from '../types/fieldFactory';

const STORAGE_KEY_FIELDS = 'formcraft_fields';
const STORAGE_KEY_TITLE  = 'formcraft_title';
const MAX_HISTORY        = 50;

function deepClone(value) {
  return JSON.parse(JSON.stringify(value));
}

function loadFromStorage() {
  try {
    const fields = JSON.parse(localStorage.getItem(STORAGE_KEY_FIELDS) ?? 'null');
    const title  = localStorage.getItem(STORAGE_KEY_TITLE) ?? '';
    return { fields: fields ?? [], title };
  } catch {
    return { fields: [], title: '' };
  }
}

function saveToStorage(fields, title) {
  try {
    localStorage.setItem(STORAGE_KEY_FIELDS, JSON.stringify(fields));
    localStorage.setItem(STORAGE_KEY_TITLE, title);
  } catch { /* quota exceeded – silently skip */ }
}

// ─────────────────────────────────────────────────────────────────────────────

const { fields: storedFields, title: storedTitle } = loadFromStorage();

export const useFormStore = create((set, get) => ({
  // ── State ──────────────────────────────────────────────────────────────────
  formTitle:      storedTitle,
  fields:         storedFields,
  editingFieldId: null,
  deleteTargetId: null,

  // History
  history:      [deepClone(storedFields)],
  historyIndex: 0,

  // UI
  activeTab:    'editor',   // 'editor' | 'settings'
  panelTab:     'add',      // 'add' | 'options'
  previewOpen:  false,
  jsonModalOpen: false,
  toasts:       [],

  // ── Derived helpers ────────────────────────────────────────────────────────
  getEditingField: () => {
    const { fields, editingFieldId } = get();
    return editingFieldId ? (fields.find(f => f.id === editingFieldId) ?? null) : null;
  },

  // ── Internal helpers ───────────────────────────────────────────────────────
  _persist: () => {
    const { fields, formTitle } = get();
    saveToStorage(fields, formTitle);
  },

  _pushHistory: (fields) => {
    const { history, historyIndex } = get();
    const trimmed = history.slice(0, historyIndex + 1);
    trimmed.push(deepClone(fields));
    if (trimmed.length > MAX_HISTORY) trimmed.shift();
    set({ history: trimmed, historyIndex: trimmed.length - 1 });
  },

  // ── Actions ────────────────────────────────────────────────────────────────
  setFormTitle: (title) => {
    set({ formTitle: title });
    get()._persist();
  },

  addField: (type) => {
    const field  = createField(type);
    const fields = [...get().fields, field];
    set({ fields, editingFieldId: field.id, panelTab: 'options' });
    get()._pushHistory(fields);
    get()._persist();
    get().showToast(`${field.config.label ?? type} added`, 'success');
    return field;
  },

  insertFieldAt: (type, index) => {
    const field  = createField(type);
    const fields = [...get().fields];
    fields.splice(index, 0, field);
    set({ fields, editingFieldId: field.id, panelTab: 'options' });
    get()._pushHistory(fields);
    get()._persist();
    get().showToast(`${field.config.label ?? type} added`, 'success');
    return field;
  },

  reorderFields: (fromIndex, toIndex) => {
    const fields = [...get().fields];
    const [moved] = fields.splice(fromIndex, 1);
    fields.splice(toIndex, 0, moved);
    set({ fields });
    get()._pushHistory(fields);
    get()._persist();
  },

  editField: (id) => {
    set({ editingFieldId: id, panelTab: 'options' });
  },

  updateFieldConfig: (id, patch) => {
    const fields = get().fields.map(f =>
      f.id === id ? { ...f, config: { ...f.config, ...patch } } : f
    );
    set({ fields });
    get()._pushHistory(fields);
    get()._persist();
  },

  duplicateField: (id) => {
    const idx = get().fields.findIndex(f => f.id === id);
    if (idx === -1) return;
    const clone = deepClone(get().fields[idx]);
    clone.id = nanoid(8);
    if (clone.config.options) {
      clone.config.options = clone.config.options.map(o => ({ ...o, id: nanoid(6) }));
    }
    const fields = [...get().fields];
    fields.splice(idx + 1, 0, clone);
    set({ fields });
    get()._pushHistory(fields);
    get()._persist();
    get().showToast('Field duplicated', 'success');
  },

  requestDelete: (id) => set({ deleteTargetId: id }),
  cancelDelete:  ()  => set({ deleteTargetId: null }),

  confirmDelete: () => {
    const { deleteTargetId, editingFieldId } = get();
    if (!deleteTargetId) return;
    const fields = get().fields.filter(f => f.id !== deleteTargetId);
    const nextEditing = editingFieldId === deleteTargetId ? null : editingFieldId;
    const nextPanel   = nextEditing ? 'options' : 'add';
    set({ fields, deleteTargetId: null, editingFieldId: nextEditing, panelTab: nextPanel });
    get()._pushHistory(fields);
    get()._persist();
    get().showToast('Field removed', 'info');
  },

  clearCanvas: () => {
    if (!get().fields.length) return;
    const fields = [];
    set({ fields, editingFieldId: null, panelTab: 'add' });
    get()._pushHistory(fields);
    get()._persist();
    get().showToast('Canvas cleared', 'info');
  },

  addOption: (fieldId) => {
    const field = get().fields.find(f => f.id === fieldId);
    if (!field) return;
    const options = [...(field.config.options ?? []), { id: nanoid(6), label: `Option ${(field.config.options?.length ?? 0) + 1}` }];
    get().updateFieldConfig(fieldId, { options });
  },

  removeOption: (fieldId, optId) => {
    const field = get().fields.find(f => f.id === fieldId);
    if (!field || field.config.options.length <= 1) return;
    const options = field.config.options.filter(o => o.id !== optId);
    get().updateFieldConfig(fieldId, { options });
  },

  updateOption: (fieldId, optId, label) => {
    const field = get().fields.find(f => f.id === fieldId);
    if (!field) return;
    const options = field.config.options.map(o => o.id === optId ? { ...o, label } : o);
    get().updateFieldConfig(fieldId, { options });
  },

  undo: () => {
    const { historyIndex, history } = get();
    if (historyIndex <= 0) return;
    const idx    = historyIndex - 1;
    const fields = deepClone(history[idx]);
    set({ fields, historyIndex: idx });
    get()._persist();
    get().showToast('Undone', 'info');
  },

  redo: () => {
    const { historyIndex, history } = get();
    if (historyIndex >= history.length - 1) return;
    const idx    = historyIndex + 1;
    const fields = deepClone(history[idx]);
    set({ fields, historyIndex: idx });
    get()._persist();
    get().showToast('Redone', 'info');
  },

  // ── UI actions ─────────────────────────────────────────────────────────────
  setActiveTab:   (tab) => set({ activeTab: tab }),
  setPanelTab:    (tab) => set({ panelTab: tab }),
  setPreviewOpen: (v)   => set({ previewOpen: v }),
  setJsonModal:   (v)   => set({ jsonModalOpen: v }),
  closePanelEdit: ()    => set({ editingFieldId: null, panelTab: 'add' }),

  showToast: (message, type = 'info') => {
    const id = nanoid(4);
    set(s => ({ toasts: [...s.toasts, { id, message, type }] }));
    setTimeout(() => set(s => ({ toasts: s.toasts.filter(t => t.id !== id) })), 3000);
  },

  // ── Schema export ──────────────────────────────────────────────────────────
  getSchema: () => {
    const { formTitle, fields } = get();
    return {
      meta: {
        title:         formTitle || 'Untitled Form',
        submissionUrl: `${window.location.origin}/forms/submit`,
        createdAt:     new Date().toISOString(),
        fieldCount:    fields.length,
      },
      fields: fields.map((f, i) => ({ order: i + 1, id: f.id, type: f.type, config: f.config })),
    };
  },
}));
