// ─── Field Type Constants ────────────────────────────────────────────────────

export const FIELD_TYPES = {
  TEXT:        'text',
  TEXTAREA:    'textarea',
  NUMBER:      'number',
  EMAIL:       'email',
  PHONE:       'phone',
  DATE:        'date',
  DROPDOWN:    'dropdown',
  RADIO:       'radio',
  CHECKBOX:    'checkbox',
  FILE:        'file',
  TITLE:       'title',
  DESCRIPTION: 'description',
  NEW_LINE:    'new-line',
  PAGE_BREAK:  'page-break',
  HIDDEN:      'hidden',
  STATE:       'state',
  CITY:        'city',
  STATE_CITY:  'state-city',
};

export const LAYOUT_FIELD_TYPES = [
  FIELD_TYPES.TITLE,
  FIELD_TYPES.DESCRIPTION,
  FIELD_TYPES.NEW_LINE,
  FIELD_TYPES.PAGE_BREAK,
];

export const CHOICE_FIELD_TYPES = [
  FIELD_TYPES.DROPDOWN,
  FIELD_TYPES.RADIO,
  FIELD_TYPES.CHECKBOX,
];

export const TEXT_FIELD_TYPES = [
  FIELD_TYPES.TEXT,
  FIELD_TYPES.TEXTAREA,
];

export const PLACEHOLDER_FIELD_TYPES = [
  FIELD_TYPES.TEXT,
  FIELD_TYPES.TEXTAREA,
  FIELD_TYPES.NUMBER,
  FIELD_TYPES.EMAIL,
  FIELD_TYPES.PHONE,
];

export const DEFAULT_VALUE_FIELD_TYPES = [
  FIELD_TYPES.TEXT,
  FIELD_TYPES.NUMBER,
  FIELD_TYPES.EMAIL,
  FIELD_TYPES.HIDDEN,
];

// ─── Palette Groups ──────────────────────────────────────────────────────────

export const PALETTE_GROUPS = [
  {
    label: 'Basic Inputs',
    fields: [
      { type: 'text',     label: 'Text Input',    colorClass: 'bg-blue-50 text-blue-600' },
      { type: 'textarea', label: 'Text Area',      colorClass: 'bg-indigo-50 text-indigo-600' },
      { type: 'number',   label: 'Number Input',   colorClass: 'bg-violet-50 text-violet-600' },
      { type: 'email',    label: 'Email Input',    colorClass: 'bg-sky-50 text-sky-600' },
      { type: 'phone',    label: 'Phone Input',    colorClass: 'bg-teal-50 text-teal-600' },
      { type: 'date',     label: 'Date Picker',    colorClass: 'bg-orange-50 text-orange-600' },
    ],
  },
  {
    label: 'Choice Fields',
    fields: [
      { type: 'dropdown', label: 'Dropdown',       colorClass: 'bg-purple-50 text-purple-600' },
      { type: 'radio',    label: 'Radio Buttons',  colorClass: 'bg-pink-50 text-pink-600' },
      { type: 'checkbox', label: 'Checkboxes',     colorClass: 'bg-rose-50 text-rose-600' },
    ],
  },
  {
    label: 'Media & Files',
    fields: [
      { type: 'file',     label: 'File Upload',    colorClass: 'bg-amber-50 text-amber-600' },
    ],
  },
  {
    label: 'Layout & Structure',
    fields: [
      { type: 'title',       label: 'Title',         colorClass: 'bg-slate-100 text-slate-600' },
      { type: 'description', label: 'Description',   colorClass: 'bg-slate-100 text-slate-600' },
      { type: 'new-line',    label: 'New Line',      colorClass: 'bg-slate-100 text-slate-500' },
      { type: 'page-break',  label: 'Page Break',    colorClass: 'bg-blue-50 text-blue-600' },
      { type: 'hidden',      label: 'Hidden Field',  colorClass: 'bg-amber-50 text-amber-600' },
    ],
  },
  {
    label: 'Location',
    fields: [
      { type: 'state',      label: 'State',          colorClass: 'bg-green-50 text-green-600' },
      { type: 'city',       label: 'City',           colorClass: 'bg-green-50 text-green-600' },
      { type: 'state-city', label: 'State & City',   colorClass: 'bg-emerald-50 text-emerald-600' },
    ],
  },
];

// Flat lookup map: type → palette meta
export const FIELD_META_MAP = Object.fromEntries(
  PALETTE_GROUPS.flatMap(g => g.fields).map(f => [f.type, f])
);

export const US_STATES = [
  'Alabama','Alaska','Arizona','Arkansas','California','Colorado','Connecticut',
  'Delaware','Florida','Georgia','Hawaii','Idaho','Illinois','Indiana','Iowa',
  'Kansas','Kentucky','Louisiana','Maine','Maryland','Massachusetts','Michigan',
  'Minnesota','Mississippi','Missouri','Montana','Nebraska','Nevada',
  'New Hampshire','New Jersey','New Mexico','New York','North Carolina',
  'North Dakota','Ohio','Oklahoma','Oregon','Pennsylvania','Rhode Island',
  'South Carolina','South Dakota','Tennessee','Texas','Utah','Vermont',
  'Virginia','Washington','West Virginia','Wisconsin','Wyoming',
];
