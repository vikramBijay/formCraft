import { useState } from 'react';
import { PALETTE_GROUPS } from '../../constants/fieldTypes';
import { PaletteTile } from './PaletteTile';
import { IconSearch } from '../UI/Icons';

/**
 * The "Add Fields" sub-panel in the right sidebar.
 * Shows searchable grouped field type tiles.
 */
export function PalettePanel() {
  const [search, setSearch] = useState('');

  const query = search.trim().toLowerCase();

  const filteredGroups = PALETTE_GROUPS
    .map(g => ({
      ...g,
      fields: g.fields.filter(f =>
        !query || f.label.toLowerCase().includes(query) || f.type.toLowerCase().includes(query)
      ),
    }))
    .filter(g => g.fields.length > 0);

  return (
    <div className="flex-1 overflow-y-auto scrollbar-thin p-3">
      {/* Search */}
      <div className="relative mb-3">
        <IconSearch className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-ink-400"/>
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search fields…"
          className="w-full pl-8 pr-3 py-2 text-xs rounded-lg border border-ink-200 bg-ink-50 focus:bg-white transition-colors"
        />
      </div>

      {filteredGroups.length === 0 ? (
        <div className="text-center py-8 text-ink-400">
          <p className="text-xs">No fields match "<span className="font-medium">{search}</span>"</p>
        </div>
      ) : (
        filteredGroups.map(group => (
          <div key={group.label} className="mb-4">
            <p className="text-[10px] font-semibold text-ink-400 uppercase tracking-widest mb-2 px-1">
              {group.label}
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {group.fields.map(tile => (
                <PaletteTile key={tile.type} tile={tile}/>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
}
