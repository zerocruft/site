import { useState } from 'react';
import { Sliders, Copy, Check } from 'lucide-react';

interface ShaderSetting {
  key: string;
  label: string;
  value: string;
  description: string;
}

const INITIAL_SETTINGS: ShaderSetting[] = [
  {
    key: 'VOLUMETRIC_FOG',
    label: 'Volumetric Fog',
    value: 'Medium',
    description: 'Soft morning mist in valleys without washing out distant silhouettes.',
  },
  {
    key: 'TORCH_WARMTH',
    label: 'Lantern & Campfire Glow',
    value: 'Warm (2700K)',
    description: 'Deep amber light that makes timber interiors feel lived-in at night.',
  },
  {
    key: 'WATER_REFLECTIONS',
    label: 'Water Reflections',
    value: 'Screen-Space',
    description: 'Crisp river and lake reflections of pines and clouds.',
  },
  {
    key: 'CLOUD_STYLE',
    label: 'Cloud Layers',
    value: 'Volumetric',
    description: 'Slow-moving, layered clouds that cast subtle ground shadows.',
  },
  {
    key: 'SHADOW_DISTANCE',
    label: 'Shadow Distance',
    value: '12 Chunks',
    description: 'Balanced shadow reach for forests and mountain ridges.',
  },
];

export default function ShaderInspector() {
  const [selected, setSelected] = useState<string>(INITIAL_SETTINGS[0].key);
  const [copied, setCopied] = useState(false);

  const active = INITIAL_SETTINGS.find((s) => s.key === selected) ?? INITIAL_SETTINGS[0];

  const copyConfig = async () => {
    const snippet = INITIAL_SETTINGS.map((s) => `${s.key}=${s.value}`).join('\n');
    await navigator.clipboard.writeText(snippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '20px',
        backgroundColor: 'var(--bg-surface)',
        border: '1px solid var(--border-medium)',
        borderRadius: 'var(--radius-lg)',
        padding: '24px',
      }}
    >
      {/* Left: Setting Selector */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '8px',
            color: 'var(--accent)',
            fontSize: '0.8rem',
          }}
          className="font-mono"
        >
          <Sliders size={14} />
          <span>SHADER PROFILE SETTINGS</span>
        </div>

        {INITIAL_SETTINGS.map((setting) => {
          const isSelected = setting.key === selected;
          return (
            <button
              key={setting.key}
              type="button"
              onClick={() => setSelected(setting.key)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                minHeight: '44px',
                padding: '10px 14px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: isSelected ? 'var(--accent-soft)' : 'var(--bg-base)',
                border: `1px solid ${isSelected ? 'var(--accent-border)' : 'var(--border-subtle)'}`,
                color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)',
                textAlign: 'left',
                transition: 'all 160ms var(--ease-out)',
              }}
            >
              <span style={{ fontWeight: 600, fontSize: '0.92rem' }}>{setting.label}</span>
              <span
                className="font-mono"
                style={{
                  fontSize: '0.78rem',
                  color: isSelected ? 'var(--accent)' : 'var(--text-muted)',
                }}
              >
                {setting.value}
              </span>
            </button>
          );
        })}
      </div>

      {/* Right: Detail & Copyable Config */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: '20px',
          padding: '20px',
          borderRadius: 'var(--radius-md)',
          backgroundColor: 'var(--bg-base)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        <div>
          <div
            className="font-mono"
            style={{ fontSize: '0.75rem', color: 'var(--accent)', marginBottom: '8px' }}
          >
            {active.key} = {active.value}
          </div>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '10px' }}>{active.label}</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
            {active.description}
          </p>
        </div>

        <button
          type="button"
          onClick={copyConfig}
          className="btn btn-secondary"
          style={{ alignSelf: 'flex-start', fontSize: '0.875rem' }}
        >
          {copied ? <Check size={16} color="var(--moss)" /> : <Copy size={16} />}
          <span>{copied ? 'Copied Profile Snippet' : 'Copy Shader Settings'}</span>
        </button>
      </div>
    </div>
  );
}
