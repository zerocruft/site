import { useState, useMemo } from 'react';
import { Search, ExternalLink, Copy, Check, Package } from 'lucide-react';

type Category = 'All' | 'Resource Pack' | 'Shaders & Visuals' | 'Immersion' | 'Performance';

interface ModEntry {
  name: string;
  category: Exclude<Category, 'All'>;
  note: string;
  url: string;
  highlight?: boolean;
}

const MODS: ModEntry[] = [
  {
    name: 'Conquest Resource Pack',
    category: 'Resource Pack',
    note: 'Core visual identity. Realistic medieval & wilderness textures (Resource Pack only, not the Conquest Reforged modpack).',
    url: 'https://www.curseforge.com/minecraft/texture-packs/conquest_',
    highlight: true,
  },
  {
    name: 'Iris Shaders',
    category: 'Shaders & Visuals',
    note: 'Modern shader loader for Fabric. Runs our warm lantern & mist profiles.',
    url: 'https://modrinth.com/mod/iris',
  },
  {
    name: 'Sodium',
    category: 'Performance',
    note: 'Keeps frame times smooth in dense forests and detailed Conquest builds.',
    url: 'https://modrinth.com/mod/sodium',
  },
  {
    name: 'Distant Horizons',
    category: 'Shaders & Visuals',
    note: 'Extends mountain and valley horizons so the world feels vast.',
    url: 'https://modrinth.com/mod/distanthorizons',
  },
  {
    name: 'Sound Physics Remastered',
    category: 'Immersion',
    note: 'Realistic cave echoes, muffled snow, and cabin acoustics.',
    url: 'https://modrinth.com/mod/sound-physics-remastered',
  },
  {
    name: 'AmbientSounds 6',
    category: 'Immersion',
    note: 'Wind through pines, crickets at dusk, and river currents.',
    url: 'https://modrinth.com/mod/ambientsounds',
  },
  {
    name: 'Continuity',
    category: 'Shaders & Visuals',
    note: 'Connected textures for Conquest stone, timber, and glass.',
    url: 'https://modrinth.com/mod/continuity',
  },
  {
    name: 'Falling Leaves',
    category: 'Immersion',
    note: 'Gentle leaf particles drifting down in forests.',
    url: 'https://modrinth.com/mod/fallingleaves',
  },
];

const CATEGORIES: Category[] = ['All', 'Resource Pack', 'Shaders & Visuals', 'Immersion', 'Performance'];

export default function ModpackExplorer() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [copied, setCopied] = useState(false);

  const filtered = useMemo(() => {
    return MODS.filter((m) => {
      const matchesCat = activeCategory === 'All' || m.category === activeCategory;
      const matchesQuery =
        m.name.toLowerCase().includes(query.toLowerCase()) ||
        m.note.toLowerCase().includes(query.toLowerCase());
      return matchesCat && matchesQuery;
    });
  }, [query, activeCategory]);

  const copyList = async () => {
    const text = MODS.map((m) => `- ${m.name} (${m.category}): ${m.url}`).join('\n');
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Controls */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '12px',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div
          style={{
            position: 'relative',
            flex: '1 1 260px',
            maxWidth: '380px',
          }}
        >
          <Search
            size={16}
            style={{
              position: 'absolute',
              left: '14px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--text-muted)',
              pointerEvents: 'none',
            }}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter mods or resource pack..."
            aria-label="Filter mods or resource pack"
            style={{
              width: '100%',
              minHeight: '44px',
              padding: '10px 14px 10px 40px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-medium)',
              color: 'var(--text-primary)',
              fontSize: '0.9375rem',
            }}
          />
        </div>

        <button
          type="button"
          onClick={copyList}
          className="btn btn-secondary"
          style={{ fontSize: '0.875rem' }}
        >
          {copied ? <Check size={16} color="var(--moss)" /> : <Copy size={16} />}
          <span>{copied ? 'Copied Mod List' : 'Copy All Links'}</span>
        </button>
      </div>

      {/* Category Pills */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        {CATEGORIES.map((cat) => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              style={{
                minHeight: '38px',
                padding: '6px 14px',
                borderRadius: 'var(--radius-pill)',
                fontSize: '0.85rem',
                fontWeight: 600,
                backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-surface)',
                border: `1px solid ${active ? 'var(--accent-border)' : 'var(--border-subtle)'}`,
                color: active ? 'var(--accent)' : 'var(--text-secondary)',
                transition: 'all 160ms var(--ease-out)',
              }}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '16px',
        }}
      >
        {filtered.map((mod) => (
          <a
            key={mod.name}
            href={mod.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '12px',
              padding: '20px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: mod.highlight ? 'oklch(0.22 0.024 62)' : 'var(--bg-surface)',
              border: `1px solid ${mod.highlight ? 'var(--accent-border)' : 'var(--border-subtle)'}`,
              transition: 'transform 180ms var(--ease-out), border-color 180ms var(--ease-out)',
            }}
          >
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '8px',
                  marginBottom: '8px',
                }}
              >
                <span
                  className="font-mono"
                  style={{
                    fontSize: '0.72rem',
                    color: mod.highlight ? 'var(--accent)' : 'var(--text-muted)',
                  }}
                >
                  {mod.category.toUpperCase()}
                </span>
                <ExternalLink size={14} color="var(--text-muted)" />
              </div>
              <h3 style={{ fontSize: '1.05rem', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                {mod.highlight && <Package size={16} color="var(--accent)" />}
                <span>{mod.name}</span>
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                {mod.note}
              </p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
