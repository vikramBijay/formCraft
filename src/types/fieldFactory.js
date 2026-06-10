import { nanoid } from 'nanoid';
import { FIELD_META_MAP } from '../constants/fieldTypes';

/**
 * Returns the default config object for a given field type.
 * @param {string} type
 * @returns {object}
 */
export function buildDefaultConfig(type) {
  const meta = FIELD_META_MAP[type] ?? { label: type };
  const base  = { label: meta.label, cssClass: '', required: false };
  const withPh = { ...base, placeholder: '' };

  switch (type) {
    case 'text':
      return { ...withPh, defaultValue: '', minChars: '', maxChars: '' };
    case 'textarea':
      return { ...withPh, minChars: '', maxChars: '' };
    case 'number':
    case 'email':
      return { ...withPh, defaultValue: '' };
    case 'phone':
      return withPh;
    case 'date':
    case 'file':
    case 'state':
    case 'city':
    case 'state-city':
      return base;
    case 'dropdown':
    case 'radio':
    case 'checkbox':
      return {
        ...base,
        placeholder: 'Select an option…',
        options: [
          { id: nanoid(6), label: 'Option 1' },
          { id: nanoid(6), label: 'Option 2' },
        ],
      };
    case 'title':
      return { label: 'Section Title', cssClass: '' };
    case 'description':
      return { label: 'Add a description for this section.', cssClass: '' };
    case 'new-line':
    case 'page-break':
      return { cssClass: '' };
    case 'hidden':
      return { ...base, defaultValue: '' };
    default:
      return base;
  }
}

/**
 * Creates a fresh field object.
 * @param {string} type
 * @returns {{ id: string, type: string, config: object }}
 */
export function createField(type) {
  return { id: nanoid(8), type, config: buildDefaultConfig(type) };
}
